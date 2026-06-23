import { getServiceBySlug } from "@/lib/services";
import ServiceTemplate from "@/components/services/ServiceTemplate";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const service = getServiceBySlug("ventures");
  if (!service) return {};
  
  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default function VenturesPage() {
  const service = getServiceBySlug("ventures");
  if (!service) notFound();

  return <ServiceTemplate service={service} />;
}
