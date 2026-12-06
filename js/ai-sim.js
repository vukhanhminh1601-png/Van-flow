/**
 * VănFlow — Rule-Based AI Simulation Layer (js/ai-sim.js)
 * Gồm 3 tính năng AI học thuật (AI-1, AI-2, AI-3) kèm xử lý lỗi minh bạch.
 */
(function (global) {
  'use strict';

  const VanFlow = (global.VanFlow = global.VanFlow || {});

  function delay(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms || 380);
    });
  }

  function isSimulatedAiFailure() {
    return VanFlow.API && VanFlow.API.getSimState() === 'ai_error';
  }

  function buildError(code, message, suggestion) {
    return { ok: false, code: code, message: message, suggestion: suggestion };
  }

  /**
   * AI-1: Gợi ý dàn ý theo tác phẩm & yêu cầu đề bài
   */
  async function suggestOutline(input) {
    await delay(360);
    if (isSimulatedAiFailure()) {
      return buildError(
        'AI_SERVICE_UNAVAILABLE',
        'Trợ lý AI-1 tạm thời quá tải (mô phỏng từ Demo Control Bar).',
        'Bạn có thể thử lại, bỏ qua bước AI hoặc tự thêm luận điểm thủ công.'
      );
    }

    const work = input && input.work;
    const topic = String((input && input.topic) || '').trim();
    if (!work) {
      return buildError(
        'MISSING_WORK',
        'Chưa chọn tác phẩm Ngữ văn để AI xây dựng dàn ý.',
        'Vui lòng chọn một tác phẩm ở danh sách phía trên rồi thử lại.'
      );
    }
    if (topic.length < 10) {
      return buildError(
        'TOPIC_TOO_SHORT',
        'Đề bài hoặc trọng tâm phân tích quá ngắn (cần tối thiểu 10 ký tự).',
        'Hãy nhập rõ vấn đề cần nghị luận, ví dụ: "Phân tích tâm lý nhân vật trong đoạn cao trào".'
      );
    }

    const themes = work.mainThemes || [];
    const quotes = work.quotes || [];
    const arts = work.artisticValues || [];

    return {
      ok: true,
      data: {
        title: 'Gợi ý dàn ý AI-1: ' + topic,
        intro:
          'Giới thiệu tác giả ' + work.author + ', hoàn cảnh sáng tác tác phẩm "' + work.title + '" (' + work.year + ') và đặt vấn đề trực tiếp: ' + topic + '.',
        points: [
          {
            id: 'ai-pt-1',
            title: 'Luận điểm 1: Bối cảnh & nền tảng vấn đề — ' + (themes[0] || 'Giá trị hiện thực'),
            evidences: [
              quotes[0] ? quotes[0].text : 'Khái quát bối cảnh mở đầu gắn với số phận nhân vật.',
              'Làm rõ hoàn cảnh nảy sinh mâu thuẫn cốt lõi trong tác phẩm.'
            ]
          },
          {
            id: 'ai-pt-2',
            title: 'Luận điểm 2: Trọng tâm phát triển — ' + (themes[1] || 'Diễn biến tâm lý & tư tưởng'),
            evidences: [
              quotes[1] ? quotes[1].text : 'Phân tích chi tiết tiêu biểu thể hiện bước chuyển nội tâm.',
              quotes[2] ? quotes[2].text : 'Đối chiếu các góc nhìn nhân vật để đào sâu lập luận.'
            ]
          },
          {
            id: 'ai-pt-3',
            title: 'Luận điểm 3: Đánh giá mở rộng — ' + (themes[2] || 'Chiều sâu nhân đạo & nghệ thuật'),
            evidences: [
              quotes[3] ? quotes[3].text : 'Liên hệ kết thúc tác phẩm và thông điệp tư tưởng của tác giả.'
            ]
          }
        ],
        artSection: arts.join('; ') + '.',
        conclusion:
          'Khẳng định sức sống bền lâu của "' + work.title + '" trong nền văn học Việt Nam và rút ra bài học nhận thức cho người đọc hôm nay.'
      },
      explanation:
        'AI-1 trích xuất 3 luận điểm từ chủ đề trọng tâm, ngân hàng dẫn chứng (' + quotes.length + ' chi tiết) và đặc sắc nghệ thuật của "' + work.title + '".'
    };
  }

  /**
   * AI-2: Chấm sơ bộ & kiểm tra diễn đạt bài nghị luận (Rubric 4 tiêu chí)
   */
  async function preGradeEssay(input) {
    await delay(420);
    if (isSimulatedAiFailure()) {
      return buildError(
        'AI_GRADING_TIMEOUT',
        'Không thể phân tích bài viết tự động do lỗi mô phỏng AI-2.',
        'Giáo viên vẫn có thể chấm điểm thủ công trực tiếp trên bảng Rubric bên phải.'
      );
    }

    const content = String((input && input.content) || '').trim();
    const minWords = (input && input.minWords) || 250;
    const words = VanFlow.Validator.countWords(content);

    if (words < 40) {
      return buildError(
        'ESSAY_TOO_SHORT',
        'Bài làm quá ngắn (' + words + ' từ) nên AI-2 chưa đủ dữ liệu đánh giá diễn đạt.',
        'Cần tối thiểu 40 từ để AI phân tích từ nối, cấu trúc đoạn và gợi ý dải điểm.'
      );
    }

    const paragraphs = content.split(/\n+/).filter(function (p) { return p.trim().length > 0; }).length;
    const connectors = ['tuy nhiên', 'thế nhưng', 'bên cạnh đó', 'không chỉ', 'mà còn', 'tóm lại', 'qua đó', 'từ đó', 'đặc biệt'];
    const lower = content.toLowerCase();
    const foundConnectors = connectors.filter(function (c) { return lower.indexOf(c) !== -1; });

    // Phát hiện từ lặp (từ > 3 ký tự xuất hiện quá nhiều lần)
    const tokens = lower.replace(/[.,;:!?()"'\n]/g, ' ').split(/\s+/).filter(function (t) { return t.length > 3; });
    const freq = {};
    tokens.forEach(function (t) { freq[t] = (freq[t] || 0) + 1; });
    const repeatedWords = Object.keys(freq)
      .filter(function (k) { return freq[k] >= 6; })
      .slice(0, 4);

    const lengthRatio = Math.min(1, words / minWords);
    const contentScore = Number((1.5 + lengthRatio * 2.25).toFixed(2));
    const structureScore = Number((paragraphs >= 3 ? 2.5 : paragraphs === 2 ? 2.0 : 1.25).toFixed(2));
    const expressionScore = Number((Math.min(2, 1.0 + foundConnectors.length * 0.25 - repeatedWords.length * 0.15)).toFixed(2));
    const creativityScore = Number((words >= minWords && foundConnectors.length >= 2 ? 0.75 : 0.5).toFixed(2));
    const total = Number((contentScore + structureScore + expressionScore + creativityScore).toFixed(2));

    return {
      ok: true,
      data: {
        metrics: {
          wordCount: words,
          paragraphCount: paragraphs,
          connectors: foundConnectors,
          repeatedWords: repeatedWords
        },
        suggestedRubric: {
          content: Math.min(4, contentScore),
          structure: Math.min(3, structureScore),
          expression: Math.max(0.5, Math.min(2, expressionScore)),
          creativity: Math.min(1, creativityScore)
        },
        suggestedTotal: total,
        suggestedFeedback:
          'Bài viết gồm ' + paragraphs + ' đoạn (' + words + ' từ), sử dụng ' + foundConnectors.length + ' từ nối lập luận' +
          (foundConnectors.length ? ' (' + foundConnectors.join(', ') + ')' : '') + '. ' +
          (words < minWords ? 'Dung lượng chưa đạt ngưỡng gợi ý ' + minWords + ' từ nên cần triển khai thêm dẫn chứng. ' : 'Dung lượng đáp ứng yêu cầu đề bài. ') +
          (repeatedWords.length ? 'Lưu ý tránh lặp từ: ' + repeatedWords.join(', ') + '.' : 'Diễn đạt khá mạch lạc, ít lỗi lặp từ.')
      },
      explanation:
        'AI-2 đánh giá dựa trên độ dài so với định mức (' + minWords + ' từ), số đoạn văn, mật độ từ nối nghị luận và tần suất lặp từ.'
    };
  }

  /**
   * AI-3: Tóm tắt tác phẩm theo 3 chế độ (quick30s | characters | values)
   */
  async function summarizeWork(work, mode) {
    await delay(300);
    if (isSimulatedAiFailure()) {
      return buildError(
        'AI_SUMMARY_FAILED',
        'Không thể tạo bản tóm tắt AI-3 lúc này.',
        'Bạn có thể đọc trực tiếp văn bản phân đoạn ở cột bên trái hoặc thử lại.'
      );
    }
    if (!work) {
      return buildError('MISSING_WORK', 'Không tìm thấy thông tin tác phẩm.', 'Vui lòng chọn một tác phẩm hợp lệ.');
    }

    const activeMode = mode || 'quick30s';
    if (activeMode === 'characters') {
      const points = (work.quotes || []).map(function (q) {
        return q.tag + ': ' + q.text;
      });
      return {
        ok: true,
        mode: 'characters',
        title: 'Nét chính nhân vật & chi tiết đắt giá',
        summary: 'Hệ thống điểm nhấn tiêu biểu trong "' + work.title + '" (' + work.author + '):',
        bullets: points,
        explanation: 'Tổng hợp từ các chi tiết trọng tâm trong ngân hàng học liệu của tác phẩm.'
      };
    }

    if (activeMode === 'values') {
      return {
        ok: true,
        mode: 'values',
        title: 'Giá trị nội dung & nghệ thuật',
        summary: 'Hai trụ cột làm nên giá trị của "' + work.title + '":',
        bullets: []
          .concat((work.mainThemes || []).map(function (t) { return 'Nội dung: ' + t; }))
          .concat((work.artisticValues || []).map(function (a) { return 'Nghệ thuật: ' + a; })),
        explanation: 'Tổng hợp từ trục chủ đề tư tưởng và thủ pháp nghệ thuật đặc trưng.'
      };
    }

    return {
      ok: true,
      mode: 'quick30s',
      title: 'Tóm tắt nhanh 30 giây',
      summary: work.summary,
      bullets: (work.excerpts || []).map(function (ex) {
        return ex.heading;
      }),
      explanation: 'Tóm lược mạch sự kiện chính qua ' + (work.excerpts ? work.excerpts.length : 0) + ' phân đoạn học tập.'
    };
  }

  /**
   * Render hộp báo lỗi AI có đủ 4 nút theo đặc tả:
   * Chỉnh sửa đầu vào / Thử lại / Bỏ qua / Dùng thủ công
   */
  function renderAIErrorBox(containerEl, errorObj, handlers) {
    if (!containerEl) return;
    const h = handlers || {};
    containerEl.innerHTML =
      '<div class="ai-error-box" role="alert">' +
      '  <div><strong>Không thể hoàn tất phân tích AI:</strong> ' + VanFlow.UI.escapeHtml(errorObj.message) + '</div>' +
      '  <div class="text-xs text-muted">' + VanFlow.UI.escapeHtml(errorObj.suggestion || '') + '</div>' +
      '  <div class="row-wrap">' +
      '    <button type="button" class="btn btn-sm btn-outline" data-ai-act="edit">Chỉnh sửa đầu vào</button>' +
      '    <button type="button" class="btn btn-sm btn-primary" data-ai-act="retry">Thử lại</button>' +
      '    <button type="button" class="btn btn-sm btn-ghost" data-ai-act="dismiss">Bỏ qua</button>' +
      '    <button type="button" class="btn btn-sm btn-secondary" data-ai-act="manual">Dùng thủ công</button>' +
      '  </div>' +
      '</div>';

    containerEl.querySelector('[data-ai-act="edit"]').addEventListener('click', function () {
      if (typeof h.onEdit === 'function') h.onEdit();
    });
    containerEl.querySelector('[data-ai-act="retry"]').addEventListener('click', function () {
      if (typeof h.onRetry === 'function') h.onRetry();
    });
    containerEl.querySelector('[data-ai-act="dismiss"]').addEventListener('click', function () {
      containerEl.innerHTML = '';
      if (typeof h.onDismiss === 'function') h.onDismiss();
    });
    containerEl.querySelector('[data-ai-act="manual"]').addEventListener('click', function () {
      containerEl.innerHTML = '';
      if (typeof h.onManual === 'function') h.onManual();
    });
  }

  VanFlow.AISim = {
    suggestOutline: suggestOutline,
    preGradeEssay: preGradeEssay,
    summarizeWork: summarizeWork,
    renderAIErrorBox: renderAIErrorBox
  };
})(window);
