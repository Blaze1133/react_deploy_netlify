import { useStoreState } from "easy-peasy";
import React from "react";

const Footer = () => {
  const postCount = useStoreState((state) => state.postCount);
  const today = new Date().getFullYear();
  return (
    <footer className="Footer">
      <p> {postCount} Blog posts</p>
    </footer>
  );
};

export default Footer;
