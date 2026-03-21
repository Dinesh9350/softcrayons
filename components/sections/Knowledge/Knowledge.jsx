import KnowledgeCard from "@/components/ui/KnowledgeCard";

const KnowledgeData = [
  {
    id: 1,
    image: "/images/knowledge/1.svg",
    category: "java",
    readTime: 20,
    title: "Spring Data Jpa",
    subtitle: "Master Database Interaction with Java Persistence API",
    author: "Anil kumar",
    authorImage: "/images/knowledge/anil.svg",
  },
  {
    id: 2,
    image: "/images/knowledge/2.svg",
    category: "java",
    readTime: 90,
    title: "Java8",
    subtitle: "Core Modern Features",
    author: "Anil kumar",
    authorImage: "/images/knowledge/anil.svg",
  },
  {
    id: 3,
    image: "/images/knowledge/3.svg",
    category: "java",
    readTime: 50,
    title: "Multi Threading",
    subtitle: "Multi Threading",
    author: "Anil kumar",
    authorImage: "/images/knowledge/anil.svg",
  },
  {
    id: 4,
    image: "/images/knowledge/4.svg",
    category: "java",
    readTime: 50,
    title: "Multi Threading",
    subtitle: "Multi Threading",
    author: "Anil kumar",
    authorImage: "/images/knowledge/anil.svg",
  },
];

const Knowledge = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Knowledge <span className="text-[#F97415]">Hub</span>
          </h2>
          <p className="text-lg text-[#737373] max-w-2xl mx-auto">
            Stay ahead with the latest insights, tutorials, and career tips from
            our experts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KnowledgeData.map((knowledge) => (
            <KnowledgeCard key={knowledge.id} {...knowledge} />
          ))}
        </div>
        <div className="text-center pt-12">
          <button className=" px-4 py-2 rounded-full border-1 border-[#FFAF87] ">
            Explore All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default Knowledge;
