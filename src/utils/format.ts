export const formatCurrency = (value: number | undefined | null) => {
    if (value == null) return '0 Som';
    return value.toLocaleString('ru-RU') + ' Som';
};
