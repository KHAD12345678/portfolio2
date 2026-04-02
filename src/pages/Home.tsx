import { useState } from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile.png";

function Home() {
  const [open, setOpen] = useState(false);

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gray-100 p-6">

     
      <motion.img
        src={profile}
        alt="profile"
        className="w-48 h-48 rounded-full shadow-lg border-4 border-blue-500 mb-6 md:mb-0 md:mr-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      />

    
      <div className="text-center md:text-left">
        <h1 className="text-4xl font-bold">KHADIJA GOUGOU</h1>
        <h2 className="text-xl text-gray-600 mt-2">
          Développeuse Full-Stack Junior
        </h2>

        
        <button
          onClick={() => setOpen(true)}
          className="mt-4 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
        >
          View CV
        </button>
      </div>

     
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          
          <div className="bg-white w-11/12 md:w-3/4 h-[80vh] rounded-lg overflow-hidden relative">
            
           
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-black text-xl"
            >
              ✖
            </button>

            {/* PDF */}
            <iframe
              src="/cv.pdf"
              className="w-full h-full"
              title="CV"
            ></iframe>

          </div>
        </div>
      )}
    </section>
  );
}

export default Home;