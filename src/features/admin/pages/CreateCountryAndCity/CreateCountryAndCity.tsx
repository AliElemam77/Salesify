import CityForm from "../../../admin/components/City/CityForm";
import CountryForm from "../../../admin/components/Country/CountryForm";

export default function CreateCountry() {
  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto">
      <CountryForm />
      <CityForm />
    </div>
  );
}
