import { CarSchema } from "@/schemas/carSchema";

type CarPropsType = {
  car: CarSchema;
};

export const CarComponent = ({ car }: CarPropsType) => {
  return (
    <div>
      ID: {car.id}, Brand: {car.brand}, Price: {car.price}, Year: {car.year}
    </div>
  );
};
