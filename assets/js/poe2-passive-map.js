(function () {
  const palette = {
    main: "#f5d697", set1: "#ee8f78", set2: "#83d5b4", both: "#c7a1eb",
    context: "#515778", ink: "#141522"
  };
  const families = ["#939bb8", "#d49b68", "#8ec9ef", "#85bcaa", "#d57e6d",
    "#b4a4ec", "#c08ebd", "#cda682", "#e2ce9f"];
  const radii = [0, 3.4, 6.7, 6.9, 8.1, 13];
  const tau = Math.PI * 2;

  function boundsOf(nodes) {
    const xs = nodes.map(node => node.x);
    const ys = nodes.map(node => node.y);
    return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
  }

  function edgeStroke(ctx, edge) {
    const { first, second, arc } = edge;
    ctx.moveTo(first.x, first.y);
    if (arc) ctx.arc(arc.x, arc.y, arc.radius, arc.start, arc.start + arc.turn, arc.turn < 0);
    ctx.lineTo(second.x, second.y);
  }

  function mount(canvas, map, inspect) {
    const ctx = canvas.getContext("2d");
    const camera = { x: 0, y: 0, zoom: 1 };
    const pointers = new Map();
    let visible = map.nodes;
    let links = map.edges;
    let worldBounds = boundsOf(visible);
    let active = {};
    let showBits = 7;
    let prior = 0;
    let matches = new Set();
    let selected = 0;
    let viewWidth = 1;
    let viewHeight = 1;
    let frame = 0;
    let gesture;
    let focusMode = "route";

    function allocation(id) {
      const bits = (active[id] || 0) & showBits;
      if (id === prior || bits & 1) return 7;
      return bits;
    }

    function tone(mask) {
      return ({ 7: "main", 2: "set1", 4: "set2", 6: "both" })[mask] || "context";
    }

    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        draw();
      });
    }

    function pointerToWorld(x, y) {
      return { x: camera.x + (x - viewWidth / 2) / camera.zoom,
        y: camera.y + (y - viewHeight / 2) / camera.zoom };
    }

    function show(mode) {
      focusMode = mode;
      const route = visible.filter(node => allocation(node.id));
      const bounds = mode === "all" || route.length < 2 ? worldBounds : boundsOf(route);
      const room = mode === "all" ? 56 : 76;
      camera.x = (bounds.left + bounds.right) / 2;
      camera.y = (bounds.top + bounds.bottom) / 2;
      camera.zoom = Math.max(.18, Math.min(mode === "all" ? 1.2 : 3,
        (viewWidth - room) / Math.max(30, bounds.right - bounds.left),
        (viewHeight - room) / Math.max(30, bounds.bottom - bounds.top)));
      schedule();
    }

    function size() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const first = viewWidth === 1;
      viewWidth = rect.width;
      viewHeight = rect.height;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(viewWidth * ratio);
      canvas.height = Math.round(viewHeight * ratio);
      if (first) show(focusMode);
      schedule();
    }

    function miniBox() {
      const width = viewWidth < 500 ? 100 : 140;
      const height = viewWidth < 500 ? 65 : 91;
      const x = viewWidth - width - 12;
      const y = viewHeight - height - 12;
      const scale = Math.min((width - 12) / Math.max(1, worldBounds.right - worldBounds.left),
        (height - 12) / Math.max(1, worldBounds.bottom - worldBounds.top));
      const x0 = x + width / 2 - (worldBounds.left + worldBounds.right) / 2 * scale;
      const y0 = y + height / 2 - (worldBounds.top + worldBounds.bottom) / 2 * scale;
      return { x, y, width, height, scale, x0, y0 };
    }

    function drawMini() {
      const mini = miniBox();
      ctx.fillStyle = "#101221ed";
      ctx.strokeStyle = "#454760";
      ctx.beginPath();
      ctx.roundRect(mini.x, mini.y, mini.width, mini.height, 7);
      ctx.fill();
      ctx.stroke();
      ctx.save();
      ctx.clip();
      for (const node of visible) {
        const color = tone(allocation(node.id));
        ctx.fillStyle = color === "context" ? "#555b79" : palette[color];
        ctx.fillRect(mini.x0 + node.x * mini.scale, mini.y0 + node.y * mini.scale, color === "context" ? .8 : 1.9, color === "context" ? .8 : 1.9);
      }
      const left = pointerToWorld(0, 0);
      const width = viewWidth / camera.zoom * mini.scale;
      const height = viewHeight / camera.zoom * mini.scale;
      ctx.strokeStyle = "#f5d697aa";
      ctx.strokeRect(mini.x0 + left.x * mini.scale, mini.y0 + left.y * mini.scale, width, height);
      ctx.restore();
    }

    function drawGlyph(node, radius, color) {
      const { x, y, family, rank } = node;
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = color;
      ctx.lineWidth = .85;
      ctx.beginPath();
      const unit = radius * .48;
      if (rank === 5 || family === 1 || rank === 4) {
        ctx.moveTo(0, -unit);
        ctx.lineTo(unit, 0);
        ctx.lineTo(0, unit);
        ctx.lineTo(-unit, 0);
        ctx.closePath();
        if (rank === 5) {
          ctx.moveTo(-unit * .58, 0);
          ctx.lineTo(unit * .58, 0);
        }
      } else if (family === 2 || family === 5) {
        for (let ray = 0; ray < 3; ray++) {
          const angle = ray * Math.PI / 3;
          ctx.moveTo(-Math.cos(angle) * unit, -Math.sin(angle) * unit);
          ctx.lineTo(Math.cos(angle) * unit, Math.sin(angle) * unit);
        }
      } else if (family === 3 || rank === 3) {
        ctx.rect(-unit * .8, -unit * .8, unit * 1.6, unit * 1.6);
      } else {
        ctx.arc(0, 0, unit * .72, 0, tau);
        ctx.moveTo(-unit, 0);
        ctx.lineTo(unit, 0);
      }
      ctx.stroke();
      ctx.restore();
    }

    function draw() {
      if (viewWidth <= 1) return;
      const backing = canvas.width / viewWidth;
      ctx.setTransform(backing, 0, 0, backing, 0, 0);
      ctx.clearRect(0, 0, viewWidth, viewHeight);
      const northwest = pointerToWorld(-42, -42);
      const southeast = pointerToWorld(viewWidth + 42, viewHeight + 42);
      const boxContains = (x, y) => x >= northwest.x && y >= northwest.y && x <= southeast.x && y <= southeast.y;
      ctx.save();
      ctx.translate(viewWidth / 2, viewHeight / 2);
      ctx.scale(camera.zoom, camera.zoom);
      ctx.translate(-camera.x, -camera.y);
      const paths = new Map(Object.keys(palette).filter(key => key !== "ink").map(key => [key, []]));
      for (const edge of links) {
        const { first, second } = edge;
        if (!boxContains(first.x, first.y) && !boxContains(second.x, second.y)) continue;
        paths.get(tone(allocation(first.id) & allocation(second.id))).push(edge);
      }
      for (const [key, edges] of [...paths.entries()].sort(([a], [b]) => (b === "context") - (a === "context"))) {
        ctx.beginPath();
        ctx.strokeStyle = palette[key];
        ctx.lineWidth = (key === "context" ? .72 : 1.8) / Math.max(.65, Math.sqrt(camera.zoom));
        ctx.globalAlpha = key === "context" ? .55 : .88;
        for (const edge of edges) edgeStroke(ctx, edge);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      const onScreen = visible.filter(node => boxContains(node.x, node.y));
      for (const node of onScreen) {
        const { id, rank, x, y, family } = node;
        const marked = allocation(id);
        const color = marked ? palette[tone(marked)] : families[family];
        const radius = radii[rank];
        if (marked && rank > 1 && camera.zoom > .35) {
          const glow = ctx.createRadialGradient(x, y, radius * .5, x, y, radius * 2.8);
          glow.addColorStop(0, color + "38");
          glow.addColorStop(1, color + "00");
          ctx.fillStyle = glow;
          ctx.fillRect(x - radius * 2.8, y - radius * 2.8, radius * 5.6, radius * 5.6);
        }
        if (selected === id || matches.has(id)) {
          ctx.beginPath();
          ctx.arc(x, y, radius + 3.2, 0, tau);
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = selected === id ? "#fff0ca" : "#a9b9ff";
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, tau);
        ctx.fillStyle = marked ? color + "42" : palette.ink;
        ctx.fill();
        ctx.strokeStyle = marked ? color : color + "88";
        ctx.lineWidth = marked ? 1.35 : .85;
        ctx.stroke();
        if (rank >= 2 && camera.zoom > .45) drawGlyph(node, radius, marked ? color : color + "ad");
        if (rank === 1 && marked && camera.zoom > .6) {
          ctx.beginPath();
          ctx.arc(x, y, radius * .32, 0, tau);
          ctx.fillStyle = color;
          ctx.fill();
        }
        if (id !== prior) continue;
        ctx.textAlign = "center";
        ctx.font = "600 8px system-ui";
        ctx.fillStyle = palette.main;
        ctx.fillText(node.name, x, y + radius + 13);
      }
      ctx.restore();
      drawMini();
    }

    function zoom(factor, x = viewWidth / 2, y = viewHeight / 2) {
      const fixed = pointerToWorld(x, y);
      camera.zoom = Math.max(.16, Math.min(7, camera.zoom * factor));
      const updated = pointerToWorld(x, y);
      camera.x += fixed.x - updated.x;
      camera.y += fixed.y - updated.y;
      schedule();
    }

    function hit(x, y) {
      const point = pointerToWorld(x, y);
      let closest;
      let best = Infinity;
      for (const node of visible) {
        const distance = Math.hypot(node.x - point.x, node.y - point.y);
        if (distance <= radii[node.rank] + 5 / camera.zoom && distance < best) {
          closest = node;
          best = distance;
        }
      }
      return closest;
    }

    function offset(event) {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function startGesture() {
      const [first, second] = pointers.values();
      gesture = first && {
        first,
        distance: second ? Math.hypot(first.x - second.x, first.y - second.y) : 0,
        moved: Boolean(second)
      };
    }

    canvas.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;
      const point = offset(event);
      pointers.set(event.pointerId, point);
      startGesture();
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", event => {
      const point = offset(event);
      if (!pointers.has(event.pointerId)) {
        inspect(hit(point.x, point.y), point, false);
        return;
      }
      const before = pointers.get(event.pointerId);
      if (!gesture.moved && Math.hypot(point.x - gesture.first.x, point.y - gesture.first.y) < 4) return;
      gesture.moved = true;
      pointers.set(event.pointerId, point);
      if (pointers.size === 2) {
        const [first, second] = pointers.values();
        const distance = Math.hypot(first.x - second.x, first.y - second.y);
        if (gesture.distance && distance) zoom(distance / gesture.distance, (first.x + second.x) / 2, (first.y + second.y) / 2);
        gesture.distance = distance;
      } else {
        camera.x -= (point.x - before.x) / camera.zoom;
        camera.y -= (point.y - before.y) / camera.zoom;
      }
      inspect(null);
      schedule();
    });
    function release(event) {
      if (!pointers.has(event.pointerId)) return;
      const { x, y } = offset(event);
      if (!gesture?.moved && event.type === "pointerup") {
        const mini = miniBox();
        if (x >= mini.x && y >= mini.y && x <= mini.x + mini.width && y <= mini.y + mini.height) {
          camera.x = (x - mini.x0) / mini.scale;
          camera.y = (y - mini.y0) / mini.scale;
          schedule();
        } else {
          inspect(hit(x, y), { x, y }, true);
        }
      }
      pointers.delete(event.pointerId);
      startGesture();
      if (gesture) gesture.moved = true;
    }
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    canvas.addEventListener("pointerleave", () => inspect(null));
    canvas.addEventListener("wheel", event => {
      if (document.activeElement !== canvas && !event.ctrlKey) return;
      event.preventDefault();
      const point = offset(event);
      zoom(Math.exp(-event.deltaY * .0019), point.x, point.y);
    }, { passive: false });
    canvas.addEventListener("keydown", event => {
      const offsets = { ArrowLeft: [-45, 0], ArrowRight: [45, 0], ArrowUp: [0, -45], ArrowDown: [0, 45] };
      const delta = offsets[event.key];
      if (!delta && !["+", "-", "0"].includes(event.key)) return;
      event.preventDefault();
      if (delta) {
        camera.x += delta[0] / camera.zoom;
        camera.y += delta[1] / camera.zoom;
        schedule();
      } else if (event.key === "0") show(focusMode);
      else zoom(event.key === "+" ? 1.35 : .74);
    });
    new ResizeObserver(size).observe(canvas);

    return {
      zoom, show, size,
      scene(nodes, edges, allocations, bits, start) {
        visible = nodes;
        links = edges;
        worldBounds = boundsOf(nodes);
        active = allocations;
        showBits = bits;
        prior = start;
        show(focusMode);
      },
      select(node, center) {
        selected = node?.id || 0;
        if (node && center) {
          camera.x = node.x;
          camera.y = node.y;
          camera.zoom = Math.max(1.8, camera.zoom);
        }
        schedule();
      },
      highlight(ids) {
        matches = new Set(ids);
        schedule();
      }
    };
  }

  window.mountPoe2PassiveMap = mount;
})();
