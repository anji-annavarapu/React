// Use the conditional operator (cond ? a : b) to render a ❌ if isPacked isn’t true.

type itemProps = {
  name: string;
  isPacked: boolean;
};

const Item = ({ name, isPacked }: itemProps) => {
  return <li className="item">{isPacked ? name + "✅" : name + "❌"}</li>;
};

const TernaryOpRender = () => {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item isPacked={true} name="Space suit" />
        <Item isPacked={true} name="Helmet with a golden leaf" />
        <Item isPacked={false} name="Photo of Tam" />
      </ul>
    </section>
  );
};

export default TernaryOpRender;
