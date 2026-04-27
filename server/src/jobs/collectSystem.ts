import si from 'systeminformation';
import Docker from 'dockerode';
import os from 'node:os';
import { cache } from '../services/cache.js';
import { eventBus } from '../services/eventBus.js';

export async function runSystemJob() {
  const [cpu, mem, fsSize, time, nets, cpuTemp] = await Promise.all([
    si.currentLoad(),
    si.mem(),
    si.fsSize(),
    si.time(),
    si.networkStats(),
    si.cpuTemperature()
  ]);

  const payload = {
    cpu: Number(cpu.currentLoad.toFixed(1)),
    ram: Number(((mem.active / mem.total) * 100).toFixed(1)),
    disk: Number((fsSize[0]?.use ?? 0).toFixed(1)),
    uptime: time.uptime,
    loadAverage: os.loadavg(),
    temperature: cpuTemp.main ?? null,
    network: {
      rx: nets[0]?.rx_sec ?? 0,
      tx: nets[0]?.tx_sec ?? 0
    }
  };

  cache.putSingleton('system_metrics', payload);
  eventBus.publish('system', payload);
}

export async function runDockerJob() {
  try {
    const docker = new Docker({ socketPath: '/var/run/docker.sock' });
    const containers = await docker.listContainers({ all: true });
    const payload = containers.map((container) => ({
      id: container.Id.slice(0, 12),
      name: container.Names[0]?.replace('/', '') ?? 'unknown',
      state: container.State,
      status: container.Status,
      image: container.Image
    }));
    cache.putSingleton('docker_status', payload);
    eventBus.publish('docker', payload);
  } catch {
    const fallback = [{ name: 'docker socket unavailable', status: 'N/A', state: 'unknown', image: '-', id: '-' }];
    cache.putSingleton('docker_status', fallback);
    eventBus.publish('docker', fallback);
  }
}
