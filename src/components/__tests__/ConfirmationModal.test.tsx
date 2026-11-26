import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import { ConfirmationModal } from '../ConfirmationModal';
import { LocaleProvider } from '../../i18n/LocaleContext';

describe('ConfirmationModal Component', () => {
  it('renders approve confirmation dialog with correct texts', () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();

    const { getByText } = render(
      <LocaleProvider>
        <ConfirmationModal
          visible={true}
          type="approve"
          isLoading={false}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      </LocaleProvider>,
    );

    expect(getByText('تأكيد الموافقة على عرض السعر')).toBeTruthy();
    expect(getByText('نعم، أوافق على العرض')).toBeTruthy();

    fireEvent.press(getByText('نعم، أوافق على العرض'));
    expect(onConfirm).toHaveBeenCalledTimes(1);

    fireEvent.press(getByText('تراجع'));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('renders reject confirmation dialog with correct texts', () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();

    const { getByText } = render(
      <LocaleProvider>
        <ConfirmationModal
          visible={true}
          type="reject"
          isLoading={false}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      </LocaleProvider>,
    );

    expect(getByText('تأكيد رفض عرض السعر')).toBeTruthy();
    expect(getByText('نعم، أرفض العرض')).toBeTruthy();

    fireEvent.press(getByText('نعم، أرفض العرض'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
