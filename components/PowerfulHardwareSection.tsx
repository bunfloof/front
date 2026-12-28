import Image from "next/image";
import { ArtPlaceholder } from "@/components/ui/art-placeholder";
import { SectionTitle } from "@/components/ui/section-title";

const specs = [
  {
    name: "Processor",
    premium: "Intel Core i9-14900KS, Core Ultra 9 285K",
    budget: "Ryzen 9 9950X3D",
  },
  { name: "Memory", premium: "DDR5 RAM", budget: "DDR5 RAM" },
  { name: "Storage", premium: "NVMe SSD", budget: "NVMe SSD" },
  {
    name: "DDoS protection",
    premium: "40 Gbps / 35 Mpps",
    budget: "40 Gbps / 35 Mpps",
  },
];

const cell = "px-3.5 py-[9px] text-left align-top";
const strong = "font-display text-[14px]/[19.5px] font-semibold";

export function PowerfulHardwareSection() {
  return (
    <section className="home-light home-edge-hardware relative -mt-4 bg-white pt-3.5">
      <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-start gap-x-11 gap-y-6 px-5 pt-11 pb-[62px] min-[900px]:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <SectionTitle scribble="hardware">
            Powerful, high-quality hardware
          </SectionTitle>
          <div className="home-drop">
            <table className="home-cut-table w-full border-collapse bg-home-box text-[13px]">
              <thead>
                <tr className="bg-home-box-head text-home-ink">
                  <td className={cell} />
                  <th scope="col" className={`${cell} ${strong}`}>
                    Premium
                  </th>
                  <th scope="col" className={`${cell} ${strong}`}>
                    Budget
                  </th>
                </tr>
              </thead>
              <tbody>
                {specs.map((spec) => (
                  <tr
                    key={spec.name}
                    className="border-t border-home-line first:border-t-0"
                  >
                    <th
                      scope="row"
                      className={`${cell} font-normal whitespace-nowrap text-home-muted`}
                    >
                      {spec.name}
                    </th>
                    <td className={`${cell} text-home-ink`}>{spec.premium}</td>
                    <td className={`${cell} text-home-ink`}>{spec.budget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 flex items-center gap-2.5">
            <ArtPlaceholder
              small
              label="that food truck icon felix made"
              className="aspect-square w-[72px]"
            />
          </div>
        </div>
        <div className="home-cut-photo flex aspect-[4/3] w-full items-center justify-center bg-home-slot">
          <Image
            src="/pefetto_porca_troia.png"
            alt="The Foxomy fox mascot at a desk"
            width={1920}
            height={997}
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
