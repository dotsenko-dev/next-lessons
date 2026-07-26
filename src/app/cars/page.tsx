import { CarsClientWrapper } from "@/components/cars/CarsClientWrapper";
import { CarsComponent } from "@/components/cars/CarsComponent";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title: "All cars",
  };
};

export const revalidate = 60;

const CarsPage = () => {
  return (
    <CarsClientWrapper>
      <CarsComponent />
    </CarsClientWrapper>
  );
};

export default CarsPage;
