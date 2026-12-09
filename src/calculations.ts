/** Core supply-chain formulas. Inputs are kept deliberately plain so these functions
 * can be reused by dashboards, workflows, tests, or a future API layer. */
export type InventoryInput = { onHand:number; reserved:number; safetyStock:number; dailyDemand:number };

/** Available inventory = physical on-hand units less committed/reserved units. */
export const calcAvailable = (s:InventoryInput) => Math.max(0, s.onHand - s.reserved);
/** Reorder point = lead-time demand (14-day planning lead time in demo data) + safety stock. */
export const calcReorderPoint = (s:InventoryInput) => s.dailyDemand * 14 + s.safetyStock;
/** Days of inventory = available units / average daily demand. */
export const calcDOI = (s:InventoryInput) => s.dailyDemand > 0 ? calcAvailable(s) / s.dailyDemand : 0;
/** Excess inventory is the quantity beyond a 45-day coverage target. */
export const calcExcess = (s:InventoryInput) => Math.max(0, calcAvailable(s) - s.dailyDemand * 45);
/** Mean absolute error between a forecast series and actual demand. */
export const forecastMAE = (actual:number[], forecast:number[]) => actual.reduce((sum,v,i)=>sum+Math.abs(v-(forecast[i]||0)),0)/actual.length;
/** Root mean squared error between a forecast series and actual demand. */
export const forecastRMSE = (actual:number[], forecast:number[]) => Math.sqrt(actual.reduce((sum,v,i)=>sum+(v-(forecast[i]||0))**2,0)/actual.length);
/** MAPE, excluding zero-demand periods to avoid division by zero. */
export const forecastMAPE = (actual:number[], forecast:number[]) => { const valid=actual.map((v,i)=>v===0?null:Math.abs((v-(forecast[i]||0))/v)).filter((v):v is number=>v!==null); return valid.length?valid.reduce((a,v)=>a+v,0)/valid.length*100:0; };
export const forecastBias = (actual:number[], forecast:number[]) => actual.reduce((sum,v,i)=>sum+(forecast[i]||0)-v,0)/actual.length;
export const onTimeDelivery = (onTime:number, total:number) => total ? onTime/total*100 : 0;
export const orderFillRate = (fulfilled:number, ordered:number) => ordered ? fulfilled/ordered*100 : 0;
export const logisticsCostPerUnit = (transportCost:number, units:number) => units ? transportCost/units : 0;
export const warehouseUtilization = (used:number, capacity:number) => capacity ? used/capacity*100 : 0;
export const riskScore = (probability:number, impact:number) => probability*impact;
