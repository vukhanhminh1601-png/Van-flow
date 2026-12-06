/**
 * VănFlow — Dual-mode Data & Mock API Layer (js/api.js)
 * Tự động kết nối JSON Server (http://localhost:3000); nếu không khả dụng sẽ
 * fallback sang localStorage được khởi tạo sẵn từ window.VANFLOW_SEED_DATA.
 */
(function (global) {
  'use strict';

  const VanFlow = (global.VanFlow = global.VanFlow || {});

  const BASE_URL = 'http://localhost:3000';
  const STORAGE_KEY = 'vanflow_db_v1';
  const SIM_STATE_KEY = 'vanflow_sim_state';
  const SOFT_DELETE_STATUS = {
    users: 'disabled',
    works: 'archived',
    writingTasks: 'cancelled'
  };

  let serverAvailable = null; // null = chưa kiểm tra, true/false = đã kiểm tra trong phiên

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function generateId(prefix) {
    const clean = (prefix || 'item').replace(/[^a-zA-Z0-9]/g, '').slice(0, 4) || 'id';
    return clean + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function getSeedDb() {
    if (global.VANFLOW_SEED_DATA) {
      return clone(global.VANFLOW_SEED_DATA);
    }
    return {
      users: [],
      genres: [],
      works: [],
      characters: [],
      workNodes: [],
      outlines: [],
      writingTasks: [],
      essaySubmissions: [],
      quizResults: [],
      quizQuestions: [],
      notifications: [],
      systemConfig: []
    };
  }

  function readLocalDb() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = getSeedDb();
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      const seed = getSeedDb();
      let changed = false;
      Object.keys(seed).forEach(function (key) {
        if (!Array.isArray(parsed[key])) {
          parsed[key] = seed[key];
          changed = true;
        }
      });
      if (changed) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }
      return parsed;
    } catch (err) {
      return getSeedDb();
    }
  }

  function writeLocalDb(db) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (err) {
      console.error('Không thể ghi localStorage:', err);
    }
  }

  async function detectServer() {
    if (serverAvailable !== null) return serverAvailable;
    if (typeof global.fetch !== 'function') {
      serverAvailable = false;
      return false;
    }
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(function () { controller.abort(); }, 600) : null;
    try {
      const res = await global.fetch(BASE_URL + '/users?_limit=1', {
        method: 'GET',
        signal: controller ? controller.signal : undefined
      });
      if (timer) clearTimeout(timer);
      serverAvailable = Boolean(res && res.ok);
    } catch (e) {
      if (timer) clearTimeout(timer);
      serverAvailable = false;
    }
    return serverAvailable;
  }

  async function requestServer(path, options) {
    const res = await global.fetch(BASE_URL + path, Object.assign({
      headers: { 'Content-Type': 'application/json' }
    }, options || {}));
    if (!res.ok) {
      throw new Error('JSON Server trả về mã lỗi ' + res.status);
    }
    return res.json();
  }

  function getSimState() {
    try {
      return global.localStorage.getItem(SIM_STATE_KEY) || 'normal';
    } catch (e) {
      return 'normal';
    }
  }

  function setSimState(state) {
    const allowed = ['normal', 'loading', 'empty', 'error', 'ai_error'];
    const next = allowed.indexOf(state) !== -1 ? state : 'normal';
    try {
      global.localStorage.setItem(SIM_STATE_KEY, next);
    } catch (e) {
      // ignore storage error
    }
    return next;
  }

  async function applyReadSimulation(options) {
    if (options && options.ignoreSim) return null;
    const sim = getSimState();
    if (sim === 'error') {
      throw new Error('Đang bật chế độ mô phỏng lỗi tải dữ liệu (Demo Control Bar).');
    }
    if (sim === 'loading') {
      await new Promise(function (resolve) {
        setTimeout(resolve, 60000);
      });
    }
    if (sim === 'empty') {
      return [];
    }
    return null;
  }

  const API = {
    getMode: function () {
      if (serverAvailable === true) return 'JSON Server (localhost:3000)';
      if (serverAvailable === false) return 'LocalStorage Fallback';
      return 'Đang kiểm tra...';
    },

    getSimState: getSimState,
    setSimState: setSimState,

    list: async function (collection, options) {
      const simOverride = await applyReadSimulation(options);
      if (simOverride !== null) return simOverride;

      const useServer = await detectServer();
      let items;
      if (useServer) {
        try {
          items = await requestServer('/' + collection);
        } catch (err) {
          serverAvailable = false;
          items = clone(readLocalDb()[collection] || []);
        }
      } else {
        items = clone(readLocalDb()[collection] || []);
      }

      if (options && typeof options.filter === 'function') {
        items = items.filter(options.filter);
      }
      return items;
    },

    getById: async function (collection, id, options) {
      const simOverride = await applyReadSimulation(options);
      if (simOverride !== null) return null;

      const useServer = await detectServer();
      if (useServer) {
        try {
          return await requestServer('/' + collection + '/' + encodeURIComponent(id));
        } catch (err) {
          serverAvailable = false;
        }
      }
      const list = readLocalDb()[collection] || [];
      const found = list.find(function (item) { return item.id === id; });
      return found ? clone(found) : null;
    },

    create: async function (collection, payload) {
      const timestamp = nowIso();
      const record = Object.assign(
        {
          id: payload && payload.id ? payload.id : generateId(collection),
          status: (payload && payload.status) || 'active',
          createdAt: timestamp,
          updatedAt: timestamp
        },
        payload || {}
      );

      const useServer = await detectServer();
      if (useServer) {
        try {
          return await requestServer('/' + collection, {
            method: 'POST',
            body: JSON.stringify(record)
          });
        } catch (err) {
          serverAvailable = false;
        }
      }

      const db = readLocalDb();
      if (!Array.isArray(db[collection])) db[collection] = [];
      db[collection].push(record);
      writeLocalDb(db);
      return clone(record);
    },

    update: async function (collection, id, patch) {
      const timestamp = nowIso();
      const useServer = await detectServer();
      if (useServer) {
        try {
          return await requestServer('/' + collection + '/' + encodeURIComponent(id), {
            method: 'PATCH',
            body: JSON.stringify(Object.assign({}, patch, { updatedAt: timestamp }))
          });
        } catch (err) {
          serverAvailable = false;
        }
      }

      const db = readLocalDb();
      const list = db[collection] || [];
      const idx = list.findIndex(function (item) { return item.id === id; });
      if (idx === -1) {
        throw new Error('Không tìm thấy bản ghi cần cập nhật.');
      }
      list[idx] = Object.assign({}, list[idx], patch, { updatedAt: timestamp });
      writeLocalDb(db);
      return clone(list[idx]);
    },

    remove: async function (collection, id) {
      const useServer = await detectServer();
      if (useServer) {
        try {
          await requestServer('/' + collection + '/' + encodeURIComponent(id), {
            method: 'DELETE'
          });
          return true;
        } catch (err) {
          serverAvailable = false;
        }
      }

      const db = readLocalDb();
      const list = db[collection] || [];
      db[collection] = list.filter(function (item) { return item.id !== id; });
      writeLocalDb(db);
      return true;
    },

    softDelete: async function (collection, id) {
      const targetStatus = SOFT_DELETE_STATUS[collection] || 'archived';
      return API.update(collection, id, { status: targetStatus });
    },

    restore: async function (collection, id, restoredStatus) {
      const defaultStatus =
        collection === 'works' || collection === 'writingTasks' || collection === 'outlines'
          ? 'published'
          : 'active';
      return API.update(collection, id, { status: restoredStatus || defaultStatus });
    },

    resetData: function () {
      const seed = getSeedDb();
      writeLocalDb(seed);
      setSimState('normal');
      return clone(seed);
    }
  };

  VanFlow.API = API;
})(window);
