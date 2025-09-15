export default function Bai06() {
  type CallBack = () => void;

  const task1 = (callback: CallBack): void => {
    setTimeout(() => {
      console.log("Task 1 duoc thuc thi");
      callback();
    }, 1000);
  };

  const task2 = (callback: CallBack): void => {
    setTimeout(() => {
      console.log("Task 2 duoc thuc thi");
      callback();
    }, 1500);
  };

  const task3 = (): void => {
    setTimeout(() => {
      console.log("Task 3 duoc thuc thi! Hoan thanh");
    }, 2000);
  };

  task1(() => task2(() => task3()));

  return <div>Bai06</div>;
}
