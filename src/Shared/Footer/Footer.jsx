// @ts-ignore
import React from "react";
import { Link } from "react-router-dom";
import { developers } from "../Developers/Developer";
import { FooterLinks } from "./FooterLinks";

const Footer = () => {
  const footerLinks = FooterLinks.filter((link) => link.path);

  return (
    <footer className="bg-primary text-secondary py-6 mt-10 pb-0 mb-0">
      <div className="container mx-auto px-3 flex flex-col items-center">
        <div className="flex flex-col md:flex-row justify-between gap-6 w-full max-w-6xl">
          <div className="mb-4 md:mb-0">
            <h2 className="text-4xl font-museo">flood guard</h2>
            <p className="mt-4 text-sm">
              Your trusted source for rescue management and flood prediction.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3 text-sm">
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="inline-flex items-center justify-center rounded-md border border-secondary px-4 py-2 font-medium transition hover:bg-secondary hover:text-primary focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-primary"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <p className="max-w-md text-left md:text-right">
              Developed by{" "}
              {developers.map((developer, index) => (
                <React.Fragment key={developer.id}>
                  <Link
                    to="/developers"
                    className="font-medium hover:underline"
                  >
                    {developer.name}
                  </Link>
                  {index < developers.length - 1 ? ", " : "."}
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
        <div className="mt-6 border-t border-secondary w-full max-w-6xl">
          <p className="text-center text-sm py-4">
            &copy; {new Date().getFullYear()} Flood Guard. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
