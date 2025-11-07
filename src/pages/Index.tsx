import Silk from "@/components/Silk";
import DecryptedText from "@/components/DecryptedText";

const Index = () => {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* Silk.js Background */}
      <div className="fixed inset-0 z-0">
        <Silk
          speed={5}
          scale={1}
          color="#3d19cf"
          noiseIntensity={1.5}
          rotation={0}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
        <div className="text-center">
          <h1 className="mb-6 text-6xl font-bold tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-9xl">
            <DecryptedText
              text="KARTHIKEYAN"
              speed={25}
              maxIterations={30}
              animateOn="view"
              className="inline-block"
            />
          </h1>

          <p className="text-lg font-medium tracking-wide text-muted-foreground sm:text-xl md:text-2xl">
            <DecryptedText
              text="FULL STACK DEV | BUILDING RESPONSIVE EXPERIENCES"
              speed={20}
              maxIterations={35}
              animateOn="view"
              className="inline-block"
            />
          </p>
        </div>
      </div>
    </main>
  );
};

export default Index;
