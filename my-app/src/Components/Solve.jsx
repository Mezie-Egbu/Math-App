import { useState, useMemo } from "react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend
);
import { Line } from "react-chartjs-2";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Solve() {
  const [A, setA] = useState(0);
  const [B, setB] = useState(0);
  const [C, setC] = useState(0);
  const [D, setD] = useState(0);
  const [E, setE] = useState(0);
  const [F, setF] = useState(0);

  const a = Number(A);
  const b = Number(B);
  const c = Number(C);
  const d = Number(D);
  const e = Number(E);
  const f = Number(F);

  const xValues = Array.from({ length: 50 }, (_, i) => i - 10);
  const line1 = xValues.map((x) => ({ x, y: (c - a * x) / b }));
  const line2 = xValues.map((x) => ({ x, y: (f - d * x) / e }));

  const intersection = useMemo(() => {
    const det = a * e - b * d;
    const EPS = 1e-12;

    if (Math.abs(det) < EPS) {
      const check1 = Math.abs(a * f - c * d) < EPS;
      const check2 = Math.abs(b * f - c * e) < EPS;
      if (check1 && check2) {
        return { status: "Infinite", x: null, y: null };
      } else {
        return { status: "Parallel", x: null, y: null };
      }
    }

    const x = (c * e - b * f) / det;
    const y = (a * f - c * d) / det;
    return { status: "Unique", x, y };
  }, [a, b, c, d, e, f]);

  const intersectionDataset =
    intersection.status === "Unique"
      ? [
          {
            label: "Intersection",
            data: [{ x: intersection.x, y: intersection.y }],
            showLine: false,
            pointRadius: 10,
            pointHoverRadius: 50,
            backgroundColor: "purple",
          },
        ]
      : [];

  const data2 = {
    datasets: [
      {
        label: "Equation 1",
        data: line1,
        backgroundColor: "blue",
        borderColor: "blue",
      },
      {
        label: "Equation 2",
        data: line2,
        backgroundColor: "red",
        borderColor: "red",
      },
      ...intersectionDataset,
    ],
  };

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      x: {
        display: true,
        type: "linear",
        position: "bottom",
        ticks: { color: "white" },
        grid: { color: "white" },
        label: { color: "white" },
      },
      y: { display: true, ticks: { color: "white" }, grid: { color: "white" } },
    },
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            if (context.dataset.label === "Intersection") {
              const px = context.parsed.x;
              const py = context.parsed.y;
              return `Intersection (x: ${px.toFixed(3)}, y:${py.toFixed(3)})`;
            }
            return `x: ${context.parsed.x}, y: ${context.parsed.y}`;
          },
        },
      },
    },
  };

  const renderIntersectionText = () => {
    if (intersection.status === "Unique") {
      return (
        <div>
          <p>
            Value of X = <strong>{intersection.x.toFixed(6)}</strong>
          </p>
          <p>
            Value of Y = <strong>{intersection.y.toFixed(6)}</strong>
          </p>
        </div>
      );
    }
    if (intersection.status === "Parallel") {
      return (
        <div>
          <p>
            No unique Intersection, The lines are <strong>parallel</strong>{" "}
          </p>
        </div>
      );
    }
    if (intersection.status === "Infinite") {
      return (
        <div>
          <p>
            No unique Intersection, The lines are <strong>Coincident</strong>,
            infinitely many intersect{" "}
          </p>
        </div>
      );
    }
    return null;
  };

  useGSAP(() => {
    gsap.from(".stag", {
      opacity: 0,
      y: 20,
      duration: 1,
      stagger: 0.3,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div className="mt-5 lg:flex lg:justify-around">
      <div className=" w-[95%] sm:w-[70%] lg:w-[45%] mx-auto">
        <div className=" bg-[rgba(90,90,90,0.5)] backdrop-blur-xs border rounded-xl  shadow-2xl stag">
          <p className=" p-5">
            <input
              type="number"
              className="outline-1 w-[15%] text-center mr-2"
              value={A}
              onChange={(e) => {
                setA(e.target.value);
              }}
            />
            <label>X</label>
            <label> + </label>
            <input
              type="number"
              className="outline-1 w-[15%] text-center mr-2"
              value={B}
              onChange={(e) => {
                setB(e.target.value);
              }}
            />
            <label>Y</label>
            <label> = </label>
            <input
              type="number"
              className="outline-1 w-[15%] text-center mr-2"
              value={C}
              onChange={(e) => {
                setC(e.target.value);
              }}
            />
          </p>
          <p className="pl-5 text-3xl p-2">Equation 1</p>
        </div>
        <div className="mt-5 bg-[rgba(90,90,90,0.5)] backdrop-blur-xs rounded-xl border shadow-2xl stag">
          <p className="p-5">
            <input
              type="number"
              className="outline-1 w-[15%] text-center mr-2"
              value={D}
              onChange={(e) => {
                setD(e.target.value);
              }}
            />
            <label>X</label>
            <label> + </label>
            <input
              type="number"
              className="outline-1 w-[15%] text-center mr-2"
              value={E}
              onChange={(e) => {
                setE(e.target.value);
              }}
            />
            <label>Y</label>
            <label> = </label>
            <input
              type="number"
              className="outline-1 w-[15%] text-center mr-2"
              value={F}
              onChange={(e) => {
                setF(e.target.value);
              }}
            />
          </p>
          <p className="pl-5 p-2 text-3xl">Equation 2</p>
        </div>
        <div className="mt-5 bg-[rgba(90,90,90,0.5)] backdrop-blur-xs rounded-xl border shadow-2xl stag">
          <p className="p-5">{renderIntersectionText()}</p>
        </div>
      </div>
      <div className="bg-[rgba(90,90,90,0.5)] backdrop-blur-xs w-[95%] sm:w-[70%] lg:w-[45%] border rounded-xl h-[50vh] lg:h-[70vh] mx-auto mt-8 lg:mt-0 stag">
        <Line data={data2} options={options} />
      </div>
    </div>
  );
}
