const Certicard = (props) => {
  return (
    <div className="flex justify-between bg-mine-shaft-900 p-4 rounded-xl">
      <div className="flex gap-2 items-center">
        <div className="flex items-center justify-center p-2 bg-mine-shaft-800 rounded-md h-12 w-12">
          <img className="h-7"src={`/Icons/${props.company}.png`} alt="Google Logo" />
        </div>
        <div className="flex flex-col">
          <div className="font-semibold text-white">{props.title}</div>
          <div className="text-sm text-mine-shaft-300">{props.company}</div>

        </div>
      </div>
      <div className="text-sm text-mine-shaft-300 text-right">
        <div>{props.date}</div>
        <div>{props.id}</div>
      </div>
    </div>
  );
};

export default Certicard;
