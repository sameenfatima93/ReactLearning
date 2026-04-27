
const Card = (props) => {
  console.log(props.tital,props.age);
  
  return (
    <div>
       <div className="Card">
        <img src={props.img} alt="" />
        <h1>{props.tital}, {props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi perspiciatis magnam architecto harum laborum quo voluptas fuga quas vel tempore.</p>
        <button className="btn">Learn More</button>
      </div>
    </div>
  )
}

export default Card
