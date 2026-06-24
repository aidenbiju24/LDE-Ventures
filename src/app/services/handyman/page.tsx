import { getServiceBySlug } from "@/lib/services";
import ServiceTemplate from "@/components/services/ServiceTemplate";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const service = getServiceBySlug("handyman");
  if (!service) return {};
  
  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default function HandymanPage() {
  const service = getServiceBySlug("handyman");
  if (!service) notFound();

  return <ServiceTemplate service={service} />;
}
