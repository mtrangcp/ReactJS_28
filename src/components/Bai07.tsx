export default function Bai07() {
  type CallBack = (n: number, m: number, arr: number[]) => void;

  const myForEach = (arr: number[], callback: CallBack): void => {
    arr.forEach((el, index) => {
      callback(el, index, arr);
    });
  };

  myForEach([1, 2, 3, 4, 5, 6], (e, index, arr) => {
    console.log(
      `Vi tri: ${index} | Phan tu: ${e} | Mang: ${JSON.stringify(arr)} `
    );
  });

  return <div>Bai07</div>;
}
