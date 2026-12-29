// A process may time out or be killed after emitting an apparently successful result.
export function succeeded(reply){
  return reply?.status===0 && !reply.error && !reply.signal && !reply.killed &&
    !reply.timedOut && !reply.truncated;
}

export function parseEvents(host,stdout){
  try {
    return stdout.trim().split(/\r?\n/).map(line=>{
      const e=JSON.parse(line);
      if(!e||e.truncated||e.error)throw Error();
      return e;
    });
  } catch { throw Error('Invalid or truncated '+host+' events'); }
}
