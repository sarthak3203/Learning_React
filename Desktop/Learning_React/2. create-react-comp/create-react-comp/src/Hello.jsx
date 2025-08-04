function Hello() {

  let number = 7781;
  let age = () => {
    return 43; //here we are doing things dynamically

  }
  return <h2>
    MSD birthdate is {number} and his age is {age()} {/* here we are giving output using js dynamically */}
  </h2>
}
export default Hello;