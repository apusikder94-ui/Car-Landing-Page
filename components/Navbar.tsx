import React from "react";

const Navbar = () => {
  return (
    <div className="border-b border-black/4">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between py-4 text-gray-500">
        {/* menu section  */}
        <div className="hidden md:block">
          <div className="flex items-center justify-center gap-10 cursor-pointer">
            <p className="text-sm font-semibold leading-relaxed">Menu1</p>
            <p className="text-sm font-semibold leading-relaxed">Menu1</p>
            <p className="text-sm font-semibold leading-relaxed">Menu1</p>
          </div>
        </div>
        {/* logo section  */}
        <div className="flex items-center justify-center">
          <p className="text-2xl font-semibold text-gray-900">
            CAR <span className="text-sm text-red-600">DEALERSHIP</span>
          </p>
        </div>
        {/* menu section */}
        <div className="hidden md:block">
          <div className="flex items-center justify-center gap-10 cursor-pointer">
            <p className="text-sm font-semibold leading-relaxed">Menu1</p>
            <p className="text-sm font-semibold leading-relaxed">Menu1</p>
            <p className="text-sm font-semibold leading-relaxed">Menu1</p>
          </div>
        </div>
        {/* mobile menu section */}
      </div>
    </div>
  );
};

export default Navbar;
