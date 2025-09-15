export default function Bai03() {
  type CallBack = (n: number) => void;

  const processArray = (arr: number[], callback: CallBack): void => {
    arr.forEach((el, index) => {
      setTimeout(() => {
        callback(el);
      }, (index + 1) * 1000);
    });
  };

  processArray([1, 2, 3, 4, 5], (n: number) => {
    console.log("Phan tu thu: ", n);
  });

  return <div>Bai03</div>;
}
