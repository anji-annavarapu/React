const Drink = ({ name }: { name: string }) => {
  let part: string;
  let caffeine: string;
  let age: string;
  if (name === "tea") {
    part = "leaf";
    caffeine = "15-70 mg/cup";
    age = "5,000 years";
  } else {
    part = "bean";
    caffeine = "80-185 mg/cup";
    age = "1,000 years";
  }
  return (
    <section>
      <h1>{name}</h1>
      <dl>
        <dt>Part of plant</dt>
        <dd>{part}</dd>
        <dt>Caffeine content</dt>
        <dd>{caffeine}</dd>
        <dt>Age</dt>
        <dd>{age}</dd>
      </dl>
    </section>
  );
};

const DrinkList = () => {
  return (
    <div>
      <Drink name="tea" />
      <Drink name="coffee" />
    </div>
  );
};

export default DrinkList;
