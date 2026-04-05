import { useCallback, useEffect, useState } from "react";
// Synchronous: runs immediately when the component is rendered
// Asynchronous: runs after the component has been rendered and the browser has had a chance to paint the screen
function PracticeComponent() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUserData();
  }, []);

  const _renderNameAndAge = useCallback((name: string, age: number) => {
    return displayUserNameAndAge(name, age);
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      setName("Chinonso");
      setAge(34);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const displayUserNameAndAge = (name: string, age: number) => {
    return <div>{`Name: ${name} Age: ${age}`}</div>;
  };

  return (
    <div>
      <h1>Practice Component</h1>
      <p>This is a practice component for the creator feature.</p>
      {name && age ? _renderNameAndAge(name, age) : null}
      {loading && <p>Loading...</p>}
    </div>
  );
  
}

export default PracticeComponent