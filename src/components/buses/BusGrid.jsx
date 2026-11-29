import BusCard from "@/components/buses/BusCard";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/buses/Pagination";

const BusGrid = ({ buses = [], currentPage, totalPages, filters }) => {
  if (!buses.length) {
    return (
      <EmptyState
        title="No buses match your filter"
        description="Try shortening the bus name or checking the spelling of the stoppage area."
      />
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {buses.map((bus) => (
          <li key={bus.slug} className="h-full">
            <BusCard bus={bus} />
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          filters={filters}
        />
      </div>
    </>
  );
};

export default BusGrid;