import LearnCard from "../components/LearnCard";
import learnData from "../data/learnData";

export default function Learn() {
  return (
    <div className="max-w-6xl mx-auto py-10">

      <h1 className="text-5xl font-bold mb-3">
        Learn Cybersecurity
      </h1>

      <p className="text-gray-600 mb-10">
        Explore important cybersecurity concepts to stay safe online.
      </p>

      {learnData.map((item, index) => (
        <LearnCard
          key={index}
          item={item}
        />
      ))}

    </div>
  );
}