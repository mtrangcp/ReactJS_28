export default function Bai04() {
  type CallBack = (n: number) => void;

  const displayNumbers = (callback: CallBack, delay: number) => {
    let count: number = 1;
    setInterval(() => {
      callback(count);
      count++;
    }, delay);
  };

  displayNumbers((n: number) => {
    console.log("So thu tu: ", n);
  }, 1000);

  return <div>Bai04</div>;
}
