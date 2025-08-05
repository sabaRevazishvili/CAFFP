import React from "react";

const Header = () => {
  return (
    <header className="bg-hero flex items-center justify-center gap-1 overflow-hidden bg-white ">
      <div className=" w-300">
        <h1 className="text-7xl/22 text-white font-big mb-4">
          კავკასიის სასურსათო უსაფრთხოების ასოციაცია
        </h1>
        <button className="button">შემოგვიერთდით</button>
      </div>
    </header>
  );
};

export default Header;
