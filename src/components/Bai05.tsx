export default function Bai05() {
  type CallBack = (c: boolean) => void;

  const checkCondition = (condition: boolean, callback: CallBack): void => {
    setTimeout(() => callback(condition), 1000);
  };

  checkCondition(1 < 8, (c) => {
    console.log("Ket qua: ", c);
  });

  return <div>Bai05</div>;
}
