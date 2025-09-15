export default function Bai01() {
  type CallBack = (result: number) => void;

  const calculate = (a: number, b: number, callback: CallBack): void => {
    const sum: number = a + b;
    callback(sum);
  };

  calculate(2, 3, (result: number) => {
    console.log("Ket qua: ", result);
  });

  return <div>Bai01</div>;
}
