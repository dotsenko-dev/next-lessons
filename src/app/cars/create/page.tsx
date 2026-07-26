import { CreateCarComponent } from "@/components/cars/CreateCarComponent";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title: "Create car",
  };
};

const CreateCarPage = () => {
  return (
    <div>
      <CreateCarComponent />
    </div>
  );
};

export default CreateCarPage;
