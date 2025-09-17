import React from "react";

function Footer() {
  return (
    <footer className="w-full py-3 bg-black text-stone-200 flex flex-col">
      <div className="w-11/12 mx-auto flex justify-center items-center">
        
        <p>
        &copy; {new Date().getFullYear()} {`MonSite. Tous droits réservés.`}
      </p>
      </div>
    </footer>
  );
}

export default Footer;
