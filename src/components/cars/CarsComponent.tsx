import { carService } from "@/api/services/car.service";
import { CarComponent } from "./CarComponent";

export const CarsComponent = async () => {
  const cars = await carService.getAll();

  if (!cars) return <div>Не вдалося підвантажити автівки з сервера</div>;

  return (
    <div>
      {cars.map((car) => (
        <CarComponent key={car.id} car={car} />
      ))}
    </div>
  );
};
