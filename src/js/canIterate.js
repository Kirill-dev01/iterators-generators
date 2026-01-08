export default function canIterate(obj) {
  // null и undefined не имеют свойств, проверка нужна чтобы не упало с ошибкой
  if (obj === null || obj === undefined) {
    return false;
  }
  // Проверяем, есть ли у объекта метод-итератор
  return typeof obj[Symbol.iterator] === 'function';
}
