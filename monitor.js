import os from 'node:os';

function monitor(){
  const oldCpus = os.cpus();

  setTimeout(() => {
    const newCpus = os.cpus();

    const usage = newCpus.map((cpu, i) => {
      return {
        core: i,
        usage: calculateCPU(oldCpus[i], newCpus[i]) + '%',
      };
    });
    
    console.clear(); 
    console.table(usage);
  }, 8000);
}

function calculateCPU(oldCpus, newCpus){
  const oldTotal = Object.values(oldCpus.times).reduce((a, b) => a + b, 0);
  const newTotal = Object.values(newCpus.times).reduce((a, b) => a + b, 0);

  const idle = newCpus.times.idle - oldCpus.times.idle; 
  const total = newTotal - oldTotal;

  if (total <= 0) return '0.0'; 
  const used = total - idle;

  return ((100 * used) / total).toFixed(1);
}

setInterval(monitor, 8000); 