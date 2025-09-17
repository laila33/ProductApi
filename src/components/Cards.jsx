export default function Cards({el,index}) {
  return (
    <div key={index} className="card bg-base-100 shadow-sm">
      <figure>
        <img src={el.image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{el.title}</h2>
        <p>Price : {el.price} $</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  );
}
