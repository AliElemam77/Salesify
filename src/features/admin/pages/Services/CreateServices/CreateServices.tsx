import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import ServicesForm from "../../../components/Services/ServicesForm";

export default function CreateServices() {
  const { data: services, deleteItem } = useCrud({
    queryKey: "services",
    endpoint: "/services",
    enabled: true,
  });
  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto">
      <ServicesForm />
      <>
        <SectionHeader
          title="الخدمات"
          description="عرض جميع الخدمات المنشأة أعلاه"
        />
        <div className="bg-surface border border-border-light/30 p-6 rounded-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 shadow-lg">
          {services?.map((service: { name: string; id: string }) => (
            <div
              key={service.id}
              className="flex   flex-col gap-3 items-center justify-between p-5 rounded-lg border border-border-light/50 bg-background-alt/30 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all"
            >
              <p className="text-lg font-semibold text-text break-all">
                {service.name}
              </p>
              <div className="flex items-center gap-2 w-full">
                <button
                  onClick={() => deleteItem(service.id)}
                  className="flex-1 bg-danger text-white px-4 py-2 rounded-lg hover:bg-danger/80 hover:shadow-lg hover:shadow-danger/20 transition-all cursor-pointer font-medium"
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      </>
    </div>
  );
}
