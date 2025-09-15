export default function Bai02() {
  type CallBack = () => void;

  const delayCallback = (m: number, callback: CallBack): void => {
    setTimeout(callback, m);
  };

  delayCallback(3000, () => {
    console.log("lam btap bai 2 sau 3 giay");
  });

  return <div>Bai02</div>;
}
