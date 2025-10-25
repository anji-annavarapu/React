type CardProps = {
  children: React.ReactNode;
};

const Card = ({ children }: CardProps) => {
  return <div className="card">{children}</div>;
};

export const ChildrenProp = () => {
  return (
    <Card>
      <h2>Title</h2>
      <p>This is some card content</p>
    </Card>
  );
};
export default ChildrenProp;
