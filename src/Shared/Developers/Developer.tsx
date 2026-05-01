type Developer = {
  id: number;
  name: string;
  devId: string;
  image: string;
  contribution: string;
};

export const developers: Developer[] = [
  {
    id: 1,
    name: "Farjana Hoque Remo",
    devId: "09",
    image: "https://static.vecteezy.com/system/resources/previews/029/271/069/original/avatar-profile-icon-in-flat-style-female-user-profile-illustration-on-isolated-background-women-profile-sign-business-concept-vector.jpg",
    contribution:
      "Responsible for backend development of the project, including designing and managing server-side logic. Handled data processing and ensured smooth data flow between the frontend and database. Designed and structured the database architecture, including schema design, relationships, and optimization for efficient data storage and retrieval. Integrated RESTful APIs, managed request–response operations, and optimized system performance, contributing to a stable, secure, and efficient application. ",
  },
  {
    id: 2,
    name: "Sidratul Montaha Ayshi",
    devId: "32",
    image: "https://static.vecteezy.com/system/resources/previews/029/271/069/original/avatar-profile-icon-in-flat-style-female-user-profile-illustration-on-isolated-background-women-profile-sign-business-concept-vector.jpg",
    contribution:
      "Contributed to both frontend development and machine learning components. Designed and implemented user-friendly interfaces to improve user experience. Developed and trained the flood prediction model using relevant datasets, improved model accuracy through testing and fine-tuning, and integrated the model into the system to deliver prediction results effectively. Collaborated with cross-functional teams to ensure seamless integration between the model, frontend, and backend systems.. ",
  },
];

const DeveloperCard = ({ developer }: { developer: Developer }) => {
  return (
    <div className="w-full max-w-md bg-primary bg-opacity-15 text-primary shadow-lg rounded-lg p-6">
      <img
        src={developer.image}
        alt={`${developer.name}'s profile`}
        className="w-24 h-24 rounded-full mx-auto"
      />
      <h3 className="text-2xl font-light mt-4 text-center">{developer.name}</h3>
      <p className="text text-center">ID: {developer.devId}</p>
      <div className="mt-4 text-center">
        <p className="text-lg font-bold">Contribution:</p>
        <p className="text-balance">{developer.contribution}</p>
      </div>
    </div>
  );
};

const DeveloperPage = () => {
  return (
    <section className="flex min-h-screen w-10/12 flex-col items-center justify-center py-8 mx-auto">
      <h2 className="text-4xl font-semibold text-primary mb-12 text-center">
        Meet the Developers
      </h2>
      <div className="grid w-full max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 justify-items-center">
        {developers.map((developer) => (
          <DeveloperCard key={developer.id} developer={developer} />
        ))}
      </div>
    </section>
  );
};

export default DeveloperPage;
