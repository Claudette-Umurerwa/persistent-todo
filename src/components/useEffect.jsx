import { useEffect, useState } from "react";
import "./useEffect.css"

function LifeCycle({ name }) {
  useEffect(() => {
    console.log(`${name} mounted`);

    return () => {
      console.log(`${name} unmounted`);
    };
  }, [name]);

  return <p>Hello, {name}!</p>;
}

export default function Test() {
  const [now, setNow] = useState(new Date());
  const [width, setWidth] = useState(window.innerWidth);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Listen for window resizing
  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <p>Current time: {now.toLocaleTimeString()}</p>

      {/* <LifeCycle name="Alice" />
      <LifeCycle name="Bob" />
      <LifeCycle name="Charlie" /> */}
      </>
   
  );
}