import University from "@/components/University";
export default function Page(){
  return (
    <University
      country="Georgia"
      title="Ilia State University"
      summary="Reputed national university with modern pedagogy and supportive learning environment."
      highlights={['Modern pedagogy', 'International outlook', 'Vibrant campus life']}
      feesNote={"Tuition ~US$4,000–$5,500/year (indicative)."}
    />
  );
}