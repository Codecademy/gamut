import { MockGamutProvider, setupRtl } from '@codecademy/gamut-tests';
import { fireEvent } from '@testing-library/dom';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, useState } from 'react';

import {
  openDropdown,
  optionsIconsArray,
  optionsWithAbbreviations,
  selectOptions,
  selectOptionsObject,
} from '../__fixtures__/utils';
import { SelectDropdown } from '../SelectDropdown';
import { DEFAULT_SELECT_DROPDOWN_TRANSLATIONS } from '../SelectDropdown/core/translations';

const ToggleValidationMessageHarness = () => {
  const [hasCustomMessage, setHasCustomMessage] = useState(true);

  return (
    <>
      <button type="button" onClick={() => setHasCustomMessage(false)}>
        disable custom message
      </button>
      <SelectDropdown
        isSearchable
        name="fruit"
        options={[]}
        validationMessage={
          hasCustomMessage ? 'Enter at least 3 characters.' : undefined
        }
      />
    </>
  );
};

const CreatableMultiHarness = () => {
  const [options, setOptions] = useState(['Apple', 'Banana']);

  return (
    <SelectDropdown
      isCreatable
      multiple
      name="creatable-multi"
      options={options}
      onCreateOption={(inputValue) =>
        setOptions((prev) => [...prev, inputValue])
      }
    />
  );
};

const ControlledCreatableMultiHarness = ({
  onChange,
  onCreateOption,
}: {
  onChange?: jest.Mock;
  onCreateOption?: jest.Mock;
}) => {
  const [options, setOptions] = useState(['Apple', 'Banana']);
  const [value, setValue] = useState<string[]>(['Apple']);

  return (
    <SelectDropdown
      isCreatable
      multiple
      name="controlled-creatable-multi"
      options={options}
      value={value}
      onChange={(selected, meta) => {
        setValue(selected.map((option) => option.value));

        if (meta.action === 'create-option' && meta.option) {
          setOptions((prev) => [...prev, meta.option.value]);
        }

        onChange?.(selected, meta);
      }}
      onCreateOption={onCreateOption}
    />
  );
};

const renderToggleValidationMessage = setupRtl(
  ToggleValidationMessageHarness,
  {}
);
const renderCreatableMulti = setupRtl(CreatableMultiHarness, {});
const renderControlledCreatableMulti = setupRtl(
  ControlledCreatableMultiHarness,
  {}
);

/** There is a state pollution issue with SelectDropdown and jest which is why these are broken up into their own file.
 *  Ticket to fix: https://skillsoftdev.atlassian.net/browse/GM-1297
 */

jest.mock('@codecademy/gamut-icons', () => ({
  ...jest.requireActual<{}>('@codecademy/gamut-icons'),
  MiniChevronDownIcon: () => (
    <svg>
      <title>Mini Chevron Down Icon</title>
    </svg>
  ),
  ArrowChevronDownIcon: () => (
    <svg>
      <title>Arrow Chevron Down Icon</title>
    </svg>
  ),
  DataTransferVerticalIcon: () => (
    <svg>
      <title>Data Transfer Vertical Icon</title>
    </svg>
  ),
  CalendarIcon: () => (
    <svg>
      <title>Calendar Icon</title>
    </svg>
  ),
  EarthIcon: () => (
    <svg>
      <title>Earth Icon</title>
    </svg>
  ),
}));

const renderView = setupRtl(SelectDropdown, {
  options: selectOptions,
  name: 'colors',
});

describe('select-only combobox (isSearchable false)', () => {
  it('makes the value container the combobox and disables the hidden input', () => {
    const { view } = renderView();

    const combobox = view.getByRole('combobox');
    expect(combobox).toHaveAttribute('tabindex', '0');
    expect(combobox).toHaveAttribute('aria-haspopup', 'listbox');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).not.toHaveAttribute('aria-autocomplete');

    const hiddenInput = view.container.querySelector(
      'input[aria-hidden="true"]'
    );
    expect(hiddenInput).toBeDisabled();
    expect(hiddenInput).not.toHaveAttribute('role');
  });

  it('keeps one combobox and a disabled hidden input when id matches name', () => {
    // Mono passes the same value for id and name, so the container and the input share an id.
    const { view } = renderView({
      id: 'q-dropdown-0',
      name: 'q-dropdown-0',
      htmlFor: 'q-dropdown-0',
      instanceId: 'q-dropdown-0',
    });

    expect(view.getAllByRole('combobox')).toHaveLength(1);
    const hiddenInput = view.container.querySelector(
      'input[aria-hidden="true"]'
    );
    expect(hiddenInput).toBeDisabled();
    expect(hiddenInput).not.toHaveAttribute('role');
  });

  it('suppresses the hidden input again after being re-enabled', () => {
    const { view, update } = renderView({ isDisabled: true });

    update({ isDisabled: false });

    const hiddenInput = view.container.querySelector(
      'input[aria-hidden="true"]'
    );
    expect(hiddenInput).toBeDisabled();
    expect(hiddenInput).not.toHaveAttribute('role');
  });

  it('marks the trigger invalid while required and empty, and clears it after a selection', async () => {
    const { view } = renderView({ required: true });
    const combobox = view.getByRole('combobox');
    expect(combobox).toHaveAttribute('aria-invalid', 'true');

    await userEvent.click(combobox);
    await userEvent.click(view.getByRole('option', { name: 'green' }));

    expect(combobox).not.toHaveAttribute('aria-invalid');
  });

  it('moves focus from the required native input to the trigger', () => {
    const { view } = renderView({ required: true });
    const requiredInput =
      view.container.querySelector<HTMLInputElement>('input[required]');

    act(() => {
      requiredInput?.focus();
    });

    expect(view.getByRole('combobox')).toHaveFocus();
  });

  it('lets consumer aria props override the trigger defaults', () => {
    const { view } = renderView({
      inputProps: { combobox: { 'aria-label': 'Custom label' } },
    });

    expect(view.getByRole('combobox')).toHaveAttribute(
      'aria-label',
      'Custom label'
    );
  });

  it('opens the menu when the control padding is clicked', async () => {
    const { view } = renderView();
    const combobox = view.getByRole('combobox');

    await userEvent.click(combobox.parentElement!);

    expect(combobox).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes the menu when focus leaves through the clear button', async () => {
    const { view } = renderView({ multiple: true, value: ['red'] });
    const combobox = view.getByRole('combobox');
    await userEvent.click(combobox);

    const clearButton = view.getByLabelText('Remove all selected');
    act(() => clearButton.focus());
    fireEvent.focusOut(clearButton, { relatedTarget: document.body });

    expect(combobox).toHaveAttribute('aria-expanded', 'false');
  });

  it('still closes the menu when the consumer onBlur prevents default and stops propagation', async () => {
    const calls: string[] = [];
    const { view } = renderView({
      onBlur: (event) => {
        event.preventDefault();
        event.stopPropagation();
        calls.push('consumer blur');
      },
    });
    const combobox = view.getByRole('combobox');
    await userEvent.click(combobox);

    fireEvent.focusOut(combobox, { relatedTarget: document.body });

    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(calls).toEqual(['consumer blur']);
  });

  it('still opens the menu on focus when the consumer onFocus stops propagation', () => {
    const calls: string[] = [];
    const { view } = renderView({
      openMenuOnFocus: true,
      onFocus: (event) => {
        event.stopPropagation();
        calls.push('consumer focus');
      },
    });
    const combobox = view.getByRole('combobox');

    act(() => combobox.focus());

    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    expect(calls).toEqual(['consumer focus']);
  });

  it('keeps react-select ids: public id on the container, name on the input', () => {
    const { view } = renderView({ id: 'country-picker', name: 'country' });

    expect(document.getElementById('country-picker')).toContainElement(
      view.getByRole('combobox')
    );
    expect(document.getElementById('country')).toBeInTheDocument();
  });

  it('opens with the mouse and keeps focus on the combobox', async () => {
    const { view } = renderView();

    const combobox = view.getByRole('combobox');
    await userEvent.click(combobox);

    expect(combobox).toHaveFocus();
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    expect(view.getByRole('listbox')).toBeInTheDocument();
  });

  it('opens, moves the active option and selects with the keyboard', async () => {
    const { view } = renderView();

    const combobox = view.getByRole('combobox');
    combobox.focus();
    await userEvent.keyboard('{ArrowDown}');

    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    const activeId = combobox.getAttribute('aria-activedescendant');
    expect(activeId).toBeTruthy();
    const activeOption = document.getElementById(activeId!);
    expect(activeOption).toHaveAttribute('role', 'option');
    expect(activeOption).toHaveTextContent('red');

    await userEvent.keyboard('{ArrowDown}{Enter}');

    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).toHaveTextContent('yellow');
    expect(combobox).toHaveFocus();
  });

  it('sends the selected option to onChange when chosen by keyboard', async () => {
    const onChange = jest.fn();
    const { view } = renderView({ onChange });

    const combobox = view.getByRole('combobox');
    combobox.focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');

    expect(onChange).toHaveBeenLastCalledWith(
      { label: 'yellow', value: 'yellow' },
      expect.objectContaining({ action: 'select-option' })
    );
  });

  it('sends the selected option to onChange when chosen by mouse', async () => {
    const onChange = jest.fn();
    const { view } = renderView({ onChange });

    await userEvent.click(view.getByRole('combobox'));
    await userEvent.click(view.getByRole('option', { name: 'green' }));

    expect(onChange).toHaveBeenLastCalledWith(
      { label: 'green', value: 'green' },
      expect.objectContaining({ action: 'select-option' })
    );
    expect(view.getByRole('combobox')).toHaveTextContent('green');
  });
});

describe('select-only combobox in a form', () => {
  const renderInForm = (
    props: Partial<React.ComponentProps<typeof SelectDropdown>> = {}
  ) => {
    const onSubmit = jest.fn((event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
    });
    const view = render(
      <MockGamutProvider>
        <form data-testid="form" onSubmit={onSubmit}>
          <label htmlFor="colors">Colour</label>
          <SelectDropdown
            id="colors"
            isSearchable={false}
            name="colors"
            options={selectOptions}
            {...props}
          />
          <button type="submit">Submit</button>
        </form>
      </MockGamutProvider>
    );
    const submittedValues = () =>
      new FormData(view.getByTestId<HTMLFormElement>('form')).getAll('colors');
    return { view, onSubmit, submittedValues };
  };

  it('submits the selected value with a non-searchable select', async () => {
    const { view, submittedValues } = renderInForm();

    await userEvent.click(view.getByRole('combobox'));
    await userEvent.click(view.getByRole('option', { name: 'green' }));

    expect(submittedValues()).toEqual(['green']);
  });

  it('submits the selected value with a searchable select', async () => {
    const { view, submittedValues } = renderInForm({ isSearchable: true });

    await userEvent.click(view.getByRole('combobox'));
    await userEvent.click(view.getByRole('option', { name: 'green' }));

    expect(submittedValues()).toEqual(['green']);
  });

  it('does not submit a value when disabled', async () => {
    const { view, submittedValues } = renderInForm({
      isDisabled: true,
      value: { label: 'green', value: 'green' },
    });

    await userEvent.click(view.getByRole('button', { name: 'Submit' }));

    expect(submittedValues()).toEqual([]);
  });

  it('focuses the trigger when its label is clicked', async () => {
    const { view } = renderInForm();

    await userEvent.click(view.getByText('Colour'));

    expect(view.getByRole('combobox')).toHaveFocus();
  });

  it('moves focus to the trigger when native validation focuses the required input', () => {
    const { view } = renderInForm({ required: true });
    const form = view.getByTestId<HTMLFormElement>('form');
    const requiredInput =
      form.querySelector<HTMLInputElement>('input[required]');

    expect(form.checkValidity()).toBe(false);

    act(() => {
      requiredInput?.focus();
    });

    expect(view.getByRole('combobox')).toHaveFocus();
  });

  it('keeps the form valid once a value is selected', async () => {
    const { view } = renderInForm({ required: true });
    const form = view.getByTestId<HTMLFormElement>('form');

    await userEvent.click(view.getByRole('combobox'));
    await userEvent.click(view.getByRole('option', { name: 'green' }));

    expect(form.checkValidity()).toBe(true);
  });
});

describe('SelectDropdown', () => {
  describe('default', () => {
    it('sets the input id from name', () => {
      renderView();

      expect(document.getElementById('colors')).toBeInTheDocument();
    });

    it.each([
      ['array', selectOptions],
      ['object', selectOptionsObject],
    ])('renders options when options is an %s', async (_, options) => {
      const { view } = renderView({ options });

      await openDropdown(view);

      view.getByText('green');
    });

    it('renders a small dropdown when size is "small"', () => {
      const { view } = renderView({ size: 'small' });
      view.getByTitle('Mini Chevron Down Icon');
    });

    it('renders a medium dropdown when size is "medium"', () => {
      const { view } = renderView({ size: 'medium' });
      view.getByTitle('Arrow Chevron Down Icon');
    });

    it('renders a medium dropdown by default', () => {
      const { view } = renderView();
      view.getByTitle('Arrow Chevron Down Icon');
    });

    it('renders a dropdown with the correct maxHeight when shownOptionsLimit is specified', async () => {
      const { view } = renderView({ shownOptionsLimit: 4 });

      await openDropdown(view);

      expect(view.getByRole('listbox')).toHaveStyle({ maxHeight: '12rem' });
    });
    it('renders a dropdown with the correct maxHeight when shownOptionsLimit is specified + size is "small"', async () => {
      const { view } = renderView({
        size: 'small',
        shownOptionsLimit: 4,
      });

      await openDropdown(view);

      expect(view.getByRole('listbox')).toHaveStyle({ maxHeight: '8rem' });
    });

    it('renders a dropdown with icons', async () => {
      const { view } = renderView({ options: optionsIconsArray });

      await openDropdown(view);

      optionsIconsArray.forEach((icon) => expect(view.getByTitle(icon.label)));
    });

    it('displays icon in selected value when option has icon', async () => {
      const { view } = renderView({
        options: optionsIconsArray,
        value: 'one',
      });

      expect(
        view.getByTitle('Data Transfer Vertical Icon')
      ).toBeInTheDocument();
      const selectedValueContainer = view.getByRole('combobox').closest('div');
      expect(selectedValueContainer).toHaveTextContent(
        'Data Transfer Vertical Icon'
      );
    });

    it('function passed to onInputChanges is called on input change', async () => {
      const onInputChange = jest.fn();
      const { view } = renderView({ onInputChange });

      await openDropdown(view);

      await act(async () => {
        await userEvent.click(view.getByText('red'));
      });

      expect(onInputChange).toHaveBeenCalled();
    });

    it('works with multiple selection', async () => {
      const onChange = jest.fn();
      const { view } = renderView({
        multiple: true,
        onChange,
      });

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('red'));
      });

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('green'));
      });

      view.getByText('red');
      view.getByText('green');

      expect(onChange).toHaveBeenCalledTimes(2);
      expect(onChange).toHaveBeenNthCalledWith(
        1,
        [
          {
            label: 'red',
            value: 'red',
          },
        ],
        {
          action: 'select-option',
        }
      );
      expect(onChange).toHaveBeenNthCalledWith(
        2,
        [
          {
            label: 'red',
            value: 'red',
          },
          {
            label: 'green',
            value: 'green',
          },
        ],
        {
          action: 'select-option',
        }
      );
    });

    it('displays abbreviations in multiselect mode', async () => {
      const onChange = jest.fn();
      const { view } = renderView({
        multiple: true,
        options: optionsWithAbbreviations,
        onChange,
      });

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('United States of America'));
      });

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('United Kingdom'));
      });

      view.getByText('USA');
      view.getByText('UK');

      expect(onChange).toHaveBeenCalledTimes(2);
      expect(onChange).toHaveBeenNthCalledWith(
        1,
        [
          {
            label: 'United States of America',
            value: 'usa',
            abbreviation: 'USA',
            key: 'usa',
            size: undefined,
          },
        ],
        {
          action: 'select-option',
          option: undefined,
        }
      );
      expect(onChange).toHaveBeenNthCalledWith(
        2,
        [
          {
            label: 'United States of America',
            value: 'usa',
            abbreviation: 'USA',
            key: 'usa',
            size: undefined,
          },
          {
            label: 'United Kingdom',
            value: 'uk',
            abbreviation: 'UK',
            key: 'uk',
            size: undefined,
          },
        ],
        {
          action: 'select-option',
          option: undefined,
        }
      );
    });

    describe('inputProps functionality', () => {
      it('should apply combobox and hidden props in non-searchable mode (default)', () => {
        const { view } = renderView({
          isSearchable: false,
          inputProps: {
            hidden: {
              'data-form-field': 'test-field',
              'data-hidden-attr': 'hidden-value',
            },
            combobox: {
              'data-testid': 'non-searchable-combobox',
              'data-custom-attr': 'custom-value',
            },
          },
        });

        const comboboxInput = view.getByRole('combobox');
        expect(comboboxInput).toHaveAttribute(
          'data-testid',
          'non-searchable-combobox'
        );
        expect(comboboxInput).toHaveAttribute(
          'data-custom-attr',
          'custom-value'
        );

        const hiddenInput = view.container.querySelector(
          'input[type="hidden"][data-form-field="test-field"]'
        );
        expect(hiddenInput).toHaveAttribute('data-form-field', 'test-field');
        expect(hiddenInput).toHaveAttribute('data-hidden-attr', 'hidden-value');
      });

      it('should apply combobox and hidden props in searchable mode', () => {
        const { view } = renderView({
          isSearchable: true,
          inputProps: {
            hidden: {
              'data-form-field': 'searchable-field',
              'data-hidden-attr': 'searchable-hidden-value',
            },
            combobox: {
              'data-testid': 'searchable-combobox',
              'data-custom-attr': 'searchable-custom-value',
            },
          },
        });

        const comboboxInput = view.getByRole('combobox');
        expect(comboboxInput).toHaveAttribute(
          'data-testid',
          'searchable-combobox'
        );
        expect(comboboxInput).toHaveAttribute(
          'data-custom-attr',
          'searchable-custom-value'
        );

        const hiddenInput = view.container.querySelector(
          'input[type="hidden"][data-form-field="searchable-field"]'
        );
        expect(hiddenInput).toHaveAttribute(
          'data-form-field',
          'searchable-field'
        );
        expect(hiddenInput).toHaveAttribute(
          'data-hidden-attr',
          'searchable-hidden-value'
        );
      });

      it('should work with only combobox props (no hidden props)', () => {
        const { view } = renderView({
          isSearchable: false,
          inputProps: {
            combobox: {
              'data-testid': 'combobox-only',
              'data-aria-label': 'Custom combobox label',
            },
          },
        });

        const comboboxInput = view.getByRole('combobox');
        expect(comboboxInput).toHaveAttribute('data-testid', 'combobox-only');
        expect(comboboxInput).toHaveAttribute(
          'data-aria-label',
          'Custom combobox label'
        );
      });

      it('should work with only hidden props (no combobox props)', () => {
        const { view } = renderView({
          isSearchable: true,
          inputProps: {
            hidden: {
              'data-form-field': 'hidden-only',
              'data-validation': 'required',
            },
          },
        });

        const comboboxInput = view.getByRole('combobox');
        // Should not have any combobox-specific attributes
        expect(comboboxInput).not.toHaveAttribute('data-form-field');
        expect(comboboxInput).not.toHaveAttribute('data-validation');

        const hiddenInput = view.container.querySelector(
          'input[type="hidden"][data-form-field="hidden-only"]'
        );
        expect(hiddenInput).toHaveAttribute('data-form-field', 'hidden-only');
        expect(hiddenInput).toHaveAttribute('data-validation', 'required');
      });

      it('should handle multiple data attributes in combobox props', () => {
        const { view } = renderView({
          isSearchable: false,
          inputProps: {
            combobox: {
              'data-testid': 'multi-attr-test',
              'data-cy': 'combobox-element',
              'data-analytics': 'user-interaction',
              'data-tracking': 'form-field',
              'aria-describedby': 'help-text',
            },
          },
        });

        const comboboxInput = view.getByRole('combobox');
        expect(comboboxInput).toHaveAttribute('data-testid', 'multi-attr-test');
        expect(comboboxInput).toHaveAttribute('data-cy', 'combobox-element');
        expect(comboboxInput).toHaveAttribute(
          'data-analytics',
          'user-interaction'
        );
        expect(comboboxInput).toHaveAttribute('data-tracking', 'form-field');
        expect(comboboxInput).toHaveAttribute('aria-describedby', 'help-text');
      });

      it('should handle boolean and number values in combobox props', () => {
        const { view } = renderView({
          isSearchable: true,
          inputProps: {
            combobox: {
              'data-testid': 'type-test',
              'data-boolean-true': true,
              'data-boolean-false': false,
              'data-number': 42,
              'data-zero': 0,
            },
          },
        });

        const comboboxInput = view.getByRole('combobox');
        expect(comboboxInput).toHaveAttribute('data-testid', 'type-test');
        expect(comboboxInput).toHaveAttribute('data-boolean-true', 'true');
        expect(comboboxInput).toHaveAttribute('data-boolean-false', 'false');
        expect(comboboxInput).toHaveAttribute('data-number', '42');
        expect(comboboxInput).toHaveAttribute('data-zero', '0');
      });
    });

    describe('validationMessage', () => {
      afterEach(() => {
        jest.useRealTimers();
      });

      it('renders custom node text in place of the default "No options" state', async () => {
        jest.useFakeTimers();

        const { view } = renderView({
          options: [],
          validationMessage: 'No fruits available',
        });

        await openDropdown(view);

        act(() => {
          jest.advanceTimersByTime(500);
        });

        // Also announced via a standalone live region for screen readers.
        expect(view.getAllByText('No fruits available')).toHaveLength(2);
        expect(view.queryByText('No options')).not.toBeInTheDocument();
      });

      describe('screen reader announcement', () => {
        it('announces the validation message via a standalone live region when there are no options', async () => {
          jest.useFakeTimers();

          const { view } = renderView({
            options: [],
            validationMessage: 'Enter at least 3 characters.',
          });

          await openDropdown(view);

          act(() => {
            jest.advanceTimersByTime(500);
          });

          // Only one status region should have announcement text - react-select's
          // own internal live region stays silent when there are no options, so a
          // duplicate, non-empty announcement here would mean it started firing too.
          const statusRegions = view.getAllByRole('status');
          const announced = statusRegions.filter(
            (region) => region.textContent === 'Enter at least 3 characters.'
          );
          expect(announced).toHaveLength(1);
        });

        it('stays silent once options are present', async () => {
          jest.useFakeTimers();

          const { view } = renderView();

          await openDropdown(view);

          act(() => {
            jest.advanceTimersByTime(500);
          });

          expect(view.getByRole('status', { name: '' })).toBeInTheDocument();
        });

        it('announces react-select\'s default "No options" text when no validationMessage is set', async () => {
          jest.useFakeTimers();

          const { view } = renderView({ options: [] });

          await openDropdown(view);
          view.getByText('No options');

          act(() => {
            jest.advanceTimersByTime(500);
          });

          const statusRegions = view.getAllByRole('status');
          const announced = statusRegions.filter(
            (region) => region.textContent === 'No options'
          );
          expect(announced).toHaveLength(1);
        });

        it('falls back to announcing the default "No options" text if validationMessage is removed', async () => {
          jest.useFakeTimers();

          const { view } = renderToggleValidationMessage();

          await openDropdown(view);

          act(() => {
            jest.advanceTimersByTime(500);
          });

          expect(
            view
              .getAllByRole('status')
              .some(
                (region) =>
                  region.textContent === 'Enter at least 3 characters.'
              )
          ).toBe(true);

          act(() => {
            fireEvent.click(
              view.getByRole('button', { name: 'disable custom message' })
            );
          });
          act(() => {
            jest.advanceTimersByTime(500);
          });

          expect(
            view
              .getAllByRole('status')
              .some((region) => region.textContent === 'No options')
          ).toBe(true);
        });

        it('announces the validation message when react-select filters a non-empty options list down to zero matches', async () => {
          jest.useFakeTimers();

          const { view } = renderView({
            isSearchable: true,
            options: selectOptions,
            validationMessage: 'Enter at least 3 characters.',
          });

          await openDropdown(view);

          act(() => {
            fireEvent.change(view.getByRole('combobox'), {
              target: { value: 'zzz' },
            });
          });

          act(() => {
            jest.advanceTimersByTime(500);
          });

          const statusRegions = view.getAllByRole('status');
          const announced = statusRegions.filter(
            (region) => region.textContent === 'Enter at least 3 characters.'
          );
          expect(announced).toHaveLength(1);
        });

        it('switches the announcement when the validation reason changes, without leaving the field', async () => {
          jest.useFakeTimers();

          // Mirrors the "creatable-validated-dropdown" story: one reason for
          // input that's too short, a different reason for input that's long
          // enough but still matches nothing.
          const validate = (inputValue: string) =>
            inputValue.trim().length < 3
              ? 'Enter at least 3 characters.'
              : undefined;

          const { view } = renderView({
            isSearchable: true,
            options: selectOptions,
            validationMessage: ({ inputValue }: { inputValue: string }) =>
              validate(inputValue) ?? 'No matching fruit',
          });

          const getAnnounced = (text: string) =>
            view
              .getAllByRole('status')
              .filter((region) => region.textContent === text);

          await openDropdown(view);

          // Too short - first reason.
          act(() => {
            fireEvent.change(view.getByRole('combobox'), {
              target: { value: 'z' },
            });
          });
          act(() => {
            jest.advanceTimersByTime(500);
          });
          expect(getAnnounced('Enter at least 3 characters.')).toHaveLength(1);
          expect(getAnnounced('No matching fruit')).toHaveLength(0);

          // Long enough, but still zero matches - second, different reason.
          // No unmount/remount happens here since NoOptionsMessage stays
          // mounted throughout (options are zero both before and after);
          // only its text changes.
          act(() => {
            fireEvent.change(view.getByRole('combobox'), {
              target: { value: 'zzz' },
            });
          });
          act(() => {
            jest.advanceTimersByTime(500);
          });
          expect(getAnnounced('Enter at least 3 characters.')).toHaveLength(0);
          expect(getAnnounced('No matching fruit')).toHaveLength(1);
        });

        it('re-announces the same message after the field is left and revisited', async () => {
          jest.useFakeTimers();

          const { view } = renderView({
            isSearchable: true,
            options: selectOptions,
            validationMessage: 'Enter at least 3 characters.',
          });

          const getAnnouncedStatusRegions = () =>
            view
              .getAllByRole('status')
              .filter(
                (region) =>
                  region.textContent === 'Enter at least 3 characters.'
              );

          await openDropdown(view);
          act(() => {
            fireEvent.change(view.getByRole('combobox'), {
              target: { value: 'zz' },
            });
          });
          act(() => {
            jest.advanceTimersByTime(500);
          });

          expect(getAnnouncedStatusRegions()).toHaveLength(1);

          // Leaving the field clears the announcement immediately (not
          // debounced), so a later identical announcement still produces a
          // real DOM mutation for AT live-region behavior to pick up on.
          act(() => {
            fireEvent.focusOut(view.getByRole('combobox'));
          });

          expect(getAnnouncedStatusRegions()).toHaveLength(0);

          await openDropdown(view);
          act(() => {
            fireEvent.change(view.getByRole('combobox'), {
              target: { value: 'zz' },
            });
          });
          act(() => {
            jest.advanceTimersByTime(500);
          });

          expect(getAnnouncedStatusRegions()).toHaveLength(1);
        });

        it('clears the announcement as soon as the menu closes, even when validationMessage keeps producing the same text', async () => {
          jest.useFakeTimers();

          const { view } = renderView({
            options: [],
            validationMessage: 'No fruits available',
          });

          const getAnnouncedStatusRegions = () =>
            view
              .getAllByRole('status')
              .filter((region) => region.textContent === 'No fruits available');

          await openDropdown(view);
          act(() => {
            jest.advanceTimersByTime(500);
          });
          expect(getAnnouncedStatusRegions()).toHaveLength(1);

          // Escape closes the menu without changing the options list, so
          // `validationMessage` would still resolve to the same text -
          // clearing must be driven by the menu closing, not by the message
          // text changing.
          act(() => {
            fireEvent.keyDown(view.getByRole('combobox'), { key: 'Escape' });
          });

          expect(getAnnouncedStatusRegions()).toHaveLength(0);
        });

        it('still calls a consumer-supplied onMenuClose when clearing the announcement', async () => {
          jest.useFakeTimers();
          const onMenuClose = jest.fn();

          const { view } = renderView({
            isSearchable: true,
            options: selectOptions,
            validationMessage: 'Enter at least 3 characters.',
            onMenuClose,
          });

          const getAnnouncedStatusRegions = () =>
            view
              .getAllByRole('status')
              .filter(
                (region) =>
                  region.textContent === 'Enter at least 3 characters.'
              );

          await openDropdown(view);
          act(() => {
            fireEvent.change(view.getByRole('combobox'), {
              target: { value: 'zz' },
            });
          });
          act(() => {
            jest.advanceTimersByTime(500);
          });
          expect(getAnnouncedStatusRegions()).toHaveLength(1);

          act(() => {
            fireEvent.keyDown(view.getByRole('combobox'), { key: 'Escape' });
          });

          expect(getAnnouncedStatusRegions()).toHaveLength(0);
          expect(onMenuClose).toHaveBeenCalledTimes(1);
        });

        it('keeps announcing from the same stable live-region node across multiple announcements', async () => {
          jest.useFakeTimers();

          const { view } = renderView({
            isSearchable: true,
            options: ['Apple', 'Banana', 'Cherry'],
            validationMessage: ({ inputValue }: { inputValue: string }) =>
              inputValue ? `${inputValue} is a fruit` : 'No matching fruit',
          });

          const getAnnouncedStatusRegions = (text: string) =>
            view
              .getAllByRole('status')
              .filter((region) => region.textContent === text);

          await openDropdown(view);
          act(() => {
            fireEvent.change(view.getByRole('combobox'), {
              target: { value: 'd' },
            });
          });
          act(() => {
            jest.advanceTimersByTime(500);
          });
          const [firstAnnouncement] = getAnnouncedStatusRegions('d is a fruit');
          expect(firstAnnouncement).toBeInTheDocument();
          // VoiceOver/Safari only track a live region it discovered on its
          // first mount - swapping in a fresh DOM node for later
          // announcements makes it stop hearing them, so the node itself
          // must stay the same object across announcements.
          const liveRegionNode = view.getByRole('status');

          act(() => {
            fireEvent.focusOut(view.getByRole('combobox'));
          });

          await openDropdown(view);
          act(() => {
            fireEvent.change(view.getByRole('combobox'), {
              target: { value: 'z' },
            });
          });
          act(() => {
            jest.advanceTimersByTime(500);
          });

          const [secondAnnouncement] =
            getAnnouncedStatusRegions('z is a fruit');
          expect(secondAnnouncement).toBeInTheDocument();
          expect(secondAnnouncement).toBe(liveRegionNode);
        });
      });
    });
  });

  describe('isCreatable', () => {
    it('shows the "Add" row when input does not match any existing option', async () => {
      const { view } = renderView({ isCreatable: true });

      await act(async () => {
        await userEvent.type(view.getByRole('combobox'), 'purple');
      });

      expect(view.getByText('Add "purple"')).toBeInTheDocument();
    });

    it('does not show the "Add" row when input matches an existing option', async () => {
      const { view } = renderView({ isCreatable: true });

      await act(async () => {
        await userEvent.type(view.getByRole('combobox'), 'red');
      });

      expect(view.queryByText('Add "red"')).not.toBeInTheDocument();
    });

    it('fires onCreateOption with the typed value when the "Add" row is selected', async () => {
      const onCreateOption = jest.fn();
      const { view } = renderView({ isCreatable: true, onCreateOption });

      await act(async () => {
        await userEvent.type(view.getByRole('combobox'), 'purple');
      });

      await act(async () => {
        await userEvent.click(view.getByText('Add "purple"'));
      });

      expect(onCreateOption).toHaveBeenCalledWith('purple');
    });

    it('fires onChange with create-option when the "Add" row is selected in multi mode', async () => {
      const onChange = jest.fn();
      const { view } = renderView({
        isCreatable: true,
        multiple: true,
        onChange,
      });

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('red'));
      });

      const combobox = view.getByRole('combobox');

      await act(async () => {
        await userEvent.type(combobox, 'purple');
      });

      await act(async () => {
        await userEvent.click(view.getByText('Add "purple"'));
      });

      expect(onChange).toHaveBeenLastCalledWith(
        [
          { label: 'red', value: 'red' },
          { label: 'purple', value: 'purple', __isNew__: true },
        ],
        expect.objectContaining({
          action: 'create-option',
          option: expect.objectContaining({ value: 'purple' }),
        })
      );
    });

    it('respects a custom formatCreateLabel', async () => {
      const { view } = renderView({
        isCreatable: true,
        formatCreateLabel: (v: string) => `Create tag: "${v}"`,
      });

      await act(async () => {
        await userEvent.type(view.getByRole('combobox'), 'purple');
      });

      expect(view.getByText('Create tag: "purple"')).toBeInTheDocument();
    });

    it('hides the "Add" row when isValidNewOption returns false', async () => {
      const { view } = renderView({
        isCreatable: true,
        isValidNewOption: () => false,
      });

      await act(async () => {
        await userEvent.type(view.getByRole('combobox'), 'anything');
      });

      expect(view.queryByText('Add "anything"')).not.toBeInTheDocument();
    });

    it('places the "Add" row first when createOptionPosition is "first"', async () => {
      const { view } = renderView({
        isCreatable: true,
        createOptionPosition: 'first',
      });

      await act(async () => {
        await userEvent.type(view.getByRole('combobox'), 'e');
      });

      const optionLabels = view
        .getAllByRole('option')
        .map((o) => o.textContent);

      expect(optionLabels[0]).toBe('Add "e"');
    });

    it('places the "Add" row last by default', async () => {
      const { view } = renderView({ isCreatable: true });

      await act(async () => {
        await userEvent.type(view.getByRole('combobox'), 'e');
      });

      const optionLabels = view
        .getAllByRole('option')
        .map((o) => o.textContent);

      expect(optionLabels[optionLabels.length - 1]).toBe('Add "e"');
    });

    it('clears the typed text when the input blurs', async () => {
      const { view } = renderView({ isCreatable: true });

      const combobox = view.getByRole('combobox');

      await act(async () => {
        await userEvent.type(combobox, 'pur');
      });

      await act(async () => {
        fireEvent.focusOut(combobox);
      });

      expect(combobox).toHaveValue('');
    });

    it('forwards onInputChange to the consumer when the input blurs', async () => {
      const onInputChange = jest.fn();
      const { view } = renderView({ isCreatable: true, onInputChange });

      const combobox = view.getByRole('combobox');

      await act(async () => {
        await userEvent.type(combobox, 'pur');
      });

      onInputChange.mockClear();

      await act(async () => {
        fireEvent.focusOut(combobox);
      });

      expect(onInputChange).toHaveBeenCalledWith('', {
        action: 'input-blur',
        prevInputValue: 'pur',
      });
    });

    it('clears the typed text after an option is created', async () => {
      const { view } = renderView({ isCreatable: true });

      const combobox = view.getByRole('combobox');

      await act(async () => {
        await userEvent.type(combobox, 'purple');
      });

      await act(async () => {
        await userEvent.click(view.getByText('Add "purple"'));
      });

      expect(combobox).toHaveValue('');
    });

    it('keeps existing multi selections when a new option is created', async () => {
      const { view } = renderCreatableMulti();

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('Apple'));
      });

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('Banana'));
      });

      const combobox = view.getByRole('combobox');

      await act(async () => {
        await userEvent.type(combobox, 'Cherry');
      });

      await act(async () => {
        await userEvent.click(view.getByText('Add "Cherry"'));
      });

      expect(view.getByText('Apple')).toBeInTheDocument();
      expect(view.getByText('Banana')).toBeInTheDocument();
      expect(view.getByText('Cherry')).toBeInTheDocument();
    });

    it('keeps controlled multi selections when a new option is created', async () => {
      const onChange = jest.fn();
      const { view } = renderControlledCreatableMulti({ onChange });

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('Banana'));
      });

      const combobox = view.getByRole('combobox');

      await act(async () => {
        await userEvent.type(combobox, 'Cherry');
      });

      await act(async () => {
        await userEvent.click(view.getByText('Add "Cherry"'));
      });

      expect(view.getByText('Apple')).toBeInTheDocument();
      expect(view.getByText('Banana')).toBeInTheDocument();
      expect(view.getByText('Cherry')).toBeInTheDocument();

      expect(onChange).toHaveBeenLastCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ value: 'Apple' }),
          expect.objectContaining({ value: 'Banana' }),
          expect.objectContaining({ value: 'Cherry' }),
        ]),
        expect.objectContaining({ action: 'create-option' })
      );
    });

    describe('validationMessage', () => {
      it('supports a function that receives the current input value', async () => {
        const { view } = renderView({
          isCreatable: true,
          isValidNewOption: () => false,
          options: [],
          validationMessage: ({ inputValue }: { inputValue: string }) =>
            `No match for "${inputValue}"`,
        });

        await act(async () => {
          await userEvent.type(view.getByRole('combobox'), 'kiwi');
        });

        expect(view.getByText('No match for "kiwi"')).toBeInTheDocument();
      });
    });
  });

  describe('Translations', () => {
    it('renders the default placeholder when translations is omitted', () => {
      const { view } = renderView();

      view.getByText(DEFAULT_SELECT_DROPDOWN_TRANSLATIONS.placeholder);
    });

    it('renders a custom placeholder from translations', () => {
      const placeholder = 'Elige una opción';
      const { view } = renderView({
        translations: { placeholder },
      });

      view.getByText(placeholder);
    });

    it('renders the default "No options" text when translations is omitted', async () => {
      const { view } = renderView({ options: [] });

      await openDropdown(view);

      view.getByText(
        DEFAULT_SELECT_DROPDOWN_TRANSLATIONS.validationMessage as string
      );
    });

    it('renders a custom validationMessage from translations', async () => {
      const validationMessage = 'Sin opciones';
      const { view } = renderView({
        options: [],
        translations: { validationMessage },
      });

      await openDropdown(view);

      view.getByText(validationMessage);
      expect(view.queryByText('No options')).toBeNull();
    });

    it('supports a function validationMessage that receives the current input', async () => {
      const validationMessage = ({ inputValue }: { inputValue: string }) =>
        `Sin resultados para "${inputValue}"`;
      const { view } = renderView({
        isSearchable: true,
        options: selectOptions,
        translations: {
          validationMessage,
        },
      });

      await openDropdown(view);
      act(() => {
        fireEvent.change(view.getByRole('combobox'), {
          target: { value: 'zzz' },
        });
      });

      view.getByText(validationMessage({ inputValue: 'zzz' }));
    });

    it('renders a custom creatable label from translations', async () => {
      const formatCreateLabel = (v: string) => `Crear "${v}"`;
      const { view } = renderView({
        isCreatable: true,
        translations: { formatCreateLabel },
      });

      await act(async () => {
        await userEvent.type(view.getByRole('combobox'), 'purple');
      });

      view.getByText(formatCreateLabel('purple'));
    });

    it('uses default remove/clear-all aria-labels when translations is omitted', async () => {
      const { view } = renderView({ multiple: true });

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('red'));
      });

      view.getByLabelText(
        DEFAULT_SELECT_DROPDOWN_TRANSLATIONS.removeOptionLabel('red')
      );
      // react-select forces aria-hidden onto the clear-indicator, so query the
      // clear-all button by its aria-label attribute rather than by role.
      view.getByLabelText(DEFAULT_SELECT_DROPDOWN_TRANSLATIONS.removeAllLabel);
    });

    it('applies custom remove/clear-all aria-labels from translations', async () => {
      const removeOptionLabel = (label: string) => `Quitar ${label}`;
      const removeAllLabel = 'Quitar todo';
      const { view } = renderView({
        multiple: true,
        translations: {
          removeOptionLabel,
          removeAllLabel,
        },
      });

      await openDropdown(view);
      await act(async () => {
        await userEvent.click(view.getByText('red'));
      });

      view.getByLabelText(removeOptionLabel('red'));
      view.getByLabelText(removeAllLabel);
    });

    it('merges partial translations with defaults', async () => {
      const placeholder = 'Elige';
      const { view } = renderView({
        options: [],
        translations: { placeholder },
      });

      // Overridden key.
      view.getByText(placeholder);

      // Untouched key still uses the English default.
      await openDropdown(view);
      view.getByText(
        DEFAULT_SELECT_DROPDOWN_TRANSLATIONS.validationMessage as string
      );
    });

    it('lets an explicit placeholder prop win over the translations value', () => {
      const placeholder = 'Explicit placeholder';
      const translatedPlaceholder = 'Translated placeholder';
      const { view } = renderView({
        placeholder,
        translations: { placeholder: translatedPlaceholder },
      });

      view.getByText(placeholder);
      expect(view.queryByText(translatedPlaceholder)).toBeNull();
    });

    it('lets an explicit formatCreateLabel prop win over the translations value', async () => {
      const formatCreateLabel = (v: string) => `Prop "${v}"`;
      const translatedFormatCreateLabel = (v: string) => `Translated "${v}"`;
      const { view } = renderView({
        isCreatable: true,
        formatCreateLabel,
        translations: {
          formatCreateLabel: translatedFormatCreateLabel,
        },
      });

      await act(async () => {
        await userEvent.type(view.getByRole('combobox'), 'purple');
      });

      view.getByText(formatCreateLabel('purple'));
      expect(
        view.queryByText(translatedFormatCreateLabel('purple'))
      ).toBeNull();
    });
  });
});
