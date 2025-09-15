export default function Bai08() {
  const myFilter = <T,>(
    arr: T[],
    value: T,
    callback: (el: T, value: T, index: number, arr: T[]) => boolean
  ): T[] => {
    const result: T[] = [];
    arr.forEach((el, index) => {
      if (callback(el, value, index, arr)) {
        result.push(el);
      }
    });
    return result;
  };

  const numbers = [1, 2, 3, 3, 4, 5, 6];
  const found = myFilter(numbers, 3, (el, value) => el === value);

  console.log("Kết quả:", found);
  return <div>Bai08</div>;
}
