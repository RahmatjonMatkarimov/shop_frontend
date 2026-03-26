export const formatCurrency = (value: number | undefined | null) => {
    if (value == null) return '0 So\'m';
    return value.toLocaleString('ru-RU') + ' So\'m';
};
