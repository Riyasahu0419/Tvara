"use client";

import BlurText from "@/components/BlurText";

export default function BlurPage() {
  const handleAnimationComplete = () => {
  console.log('Animation completed!');
};

  return (


<div
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
   marginTop:"40px"
  }}
>
  
  <BlurText  text="Isn't this so cool?!"        
  delay={150}
  animateBy="words"
  direction="top"
  onAnimationComplete={handleAnimationComplete}
  className="text-2xl mb-8"
  />
</div>



  );
}
