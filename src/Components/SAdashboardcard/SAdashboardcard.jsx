import React from "react";
import { useNavigate } from "react-router"; // fixed import path
import schoolImg from "../../assets/image/schoolimage.jpg"
import schoolListImg from "../../assets/image/schoollist.avif"
import strengthImg from "../../assets/image/strength.jpeg"
import importExportImg from "../../assets/image/importexport.jpg"

function SAdashboardcard() {
  const cards = [
    {
      id: "1",
      name: "Add School",
      slug: "/addschool",
      img: schoolImg,
    },
    {
      id: "2",
      name: "School List",
      slug: "/schoollist",
      img: schoolListImg,
    },
    {
      id: "3",
      name: "Strength",
      slug: "/strength",
      img: strengthImg,
    },
    {
      id: "4",
      name: "Import",
      slug: "/import",
      img: importExportImg,
    },
    // {
    //   id: "5",
    //   name: "Export",
    //   slug: "/export",
    //   img: importExportImg,
    // },
  ];

  const navigate = useNavigate();

  return (
    <div className="flex-1 p-4 sm:p-6  min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center sm:text-left">
        Welcome to the Dashboard!
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 ">
        {cards.map((item) => (
          <div
            key={item.id}
            className=" rounded-xl shadow-md flex flex-col items-center justify-center p-4 hover:shadow-lg transition cursor-pointer w-full "
            style={{backgroundColor:"var(--form-bg)"}}
            onClick={() => navigate(item.slug)}
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-24 h-24 object-contain mb-4"
            />
            <span className="text-lg font-semibold text-center">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SAdashboardcard;
