// Tự động đồng bộ từ db.json — dùng làm dữ liệu khởi tạo fallback cho localStorage
window.VANFLOW_SEED_DATA = {
  "users": [
    {
      "id": "u-admin-1",
      "fullName": "Nguyễn Quản Trị",
      "email": "admin@vanflow.edu.vn",
      "password": "Admin@123",
      "role": "admin",
      "className": "Ban Giám hiệu",
      "school": "THPT Chu Văn An",
      "bio": "Quản trị hệ thống học liệu và phân quyền VănFlow toàn trường.",
      "avatarText": "QT",
      "status": "active",
      "createdAt": "2026-08-01T08:00:00.000Z",
      "updatedAt": "2026-11-15T09:30:00.000Z"
    },
    {
      "id": "u-teacher-1",
      "fullName": "Cô Trần Lan Anh",
      "email": "gv.lananh@vanflow.edu.vn",
      "password": "Teacher@123",
      "role": "teacher",
      "className": "12A1",
      "school": "THPT Chu Văn An",
      "bio": "Giáo viên Tổ Ngữ văn, phụ trách chuyên đề Văn học Việt Nam hiện đại.",
      "avatarText": "LA",
      "status": "active",
      "createdAt": "2026-08-05T08:15:00.000Z",
      "updatedAt": "2026-11-28T14:20:00.000Z"
    },
    {
      "id": "u-teacher-2",
      "fullName": "Thầy Phạm Minh Đức",
      "email": "gv.minhduc@vanflow.edu.vn",
      "password": "Teacher@123",
      "role": "teacher",
      "className": "12A2",
      "school": "THPT Chu Văn An",
      "bio": "Giáo viên bồi dưỡng học sinh giỏi Ngữ văn và rèn kỹ năng nghị luận văn học.",
      "avatarText": "MĐ",
      "status": "active",
      "createdAt": "2026-08-06T09:00:00.000Z",
      "updatedAt": "2026-11-20T10:10:00.000Z"
    },
    {
      "id": "u-student-1",
      "fullName": "Lê Minh Anh",
      "email": "hs.minhanh@vanflow.edu.vn",
      "password": "Student@123",
      "role": "student",
      "className": "12A1",
      "school": "THPT Chu Văn An",
      "bio": "Học sinh lớp 12A1, yêu thích phân tích diễn biến tâm lý nhân vật và thơ kháng chiến.",
      "avatarText": "MA",
      "status": "active",
      "createdAt": "2026-09-01T07:30:00.000Z",
      "updatedAt": "2026-12-01T16:45:00.000Z"
    },
    {
      "id": "u-student-2",
      "fullName": "Nguyễn Hoàng Nam",
      "email": "hs.hoangnam@vanflow.edu.vn",
      "password": "Student@123",
      "role": "student",
      "className": "12A1",
      "school": "THPT Chu Văn An",
      "bio": "Học sinh lớp 12A1, đang luyện viết mở bài và lập dàn ý nghị luận văn học.",
      "avatarText": "HN",
      "status": "active",
      "createdAt": "2026-09-01T07:40:00.000Z",
      "updatedAt": "2026-12-02T11:00:00.000Z"
    },
    {
      "id": "u-student-3",
      "fullName": "Vũ Thảo Chi",
      "email": "hs.thaochi@vanflow.edu.vn",
      "password": "Student@123",
      "role": "student",
      "className": "12A2",
      "school": "THPT Chu Văn An",
      "bio": "Tài khoản học sinh tạm khóa do chuyển lớp chờ xác nhận lại.",
      "avatarText": "TC",
      "status": "disabled",
      "createdAt": "2026-09-02T08:00:00.000Z",
      "updatedAt": "2026-11-25T15:00:00.000Z"
    }
  ],
  "genres": [
    {
      "id": "g-truyen-ngan",
      "name": "Truyện ngắn hiện đại",
      "code": "TNHD",
      "description": "Các tác phẩm tự sự cỡ nhỏ phản ánh thân phận con người và chiều sâu nhân đạo thế kỷ XX.",
      "gradeLevel": "Lớp 11 - 12",
      "workCount": 4,
      "status": "active",
      "createdAt": "2026-08-01T08:00:00.000Z",
      "updatedAt": "2026-10-10T09:00:00.000Z"
    },
    {
      "id": "g-tho-khang-chien",
      "name": "Thơ ca kháng chiến",
      "code": "TKC",
      "description": "Thơ trữ tình gắn với cảm hứng yêu nước, vẻ đẹp bi tráng của người lính và quê hương.",
      "gradeLevel": "Lớp 12",
      "workCount": 1,
      "status": "active",
      "createdAt": "2026-08-01T08:05:00.000Z",
      "updatedAt": "2026-10-11T09:00:00.000Z"
    },
    {
      "id": "g-tho-tru-tinh",
      "name": "Thơ trữ tình hiện đại",
      "code": "TTTT",
      "description": "Tiếng lòng tinh tế về tình yêu, khát vọng hạnh phúc và ý thức cá nhân.",
      "gradeLevel": "Lớp 12",
      "workCount": 1,
      "status": "active",
      "createdAt": "2026-08-01T08:10:00.000Z",
      "updatedAt": "2026-10-12T09:00:00.000Z"
    },
    {
      "id": "g-ky-but-ky",
      "name": "Ký & Bút ký văn học",
      "code": "KBK",
      "description": "Thể loại kết hợp ghi chép thực tế lịch sử - địa lý với cái tôi trữ tình uyên bác.",
      "gradeLevel": "Lớp 12",
      "workCount": 0,
      "status": "active",
      "createdAt": "2026-08-02T08:00:00.000Z",
      "updatedAt": "2026-10-12T09:15:00.000Z"
    },
    {
      "id": "g-kich-van-hoc",
      "name": "Kịch văn học",
      "code": "KVH",
      "description": "Tác phẩm sân khấu xây dựng xung đột lý tưởng nghệ thuật và hiện thực đời sống.",
      "gradeLevel": "Lớp 12",
      "workCount": 0,
      "status": "active",
      "createdAt": "2026-08-02T08:10:00.000Z",
      "updatedAt": "2026-10-15T10:00:00.000Z"
    },
    {
      "id": "g-nghi-luan-xh",
      "name": "Nghị luận văn học & xã hội",
      "code": "NLVH",
      "description": "Nhóm chủ đề rèn luyện tư duy phản biện, lập luận và bình giá tác phẩm.",
      "gradeLevel": "Lớp 10 - 12",
      "workCount": 0,
      "status": "archived",
      "createdAt": "2026-08-03T08:00:00.000Z",
      "updatedAt": "2026-11-01T11:00:00.000Z"
    }
  ],
  "works": [
    {
      "id": "w-vo-chong-a-phu",
      "title": "Vợ chồng A Phủ",
      "author": "Tô Hoài",
      "year": 1952,
      "genreId": "g-truyen-ngan",
      "grade": "Lớp 12",
      "period": "Văn học 1945–1975",
      "summary": "Tác phẩm khắc họa số phận bi thương của người dân lao động miền núi Tây Bắc dưới ách thống trị tàn bạo của cha con thống lý Pá Tra và quá trình vùng lên tự giải phóng theo ánh sáng cách mạng.",
      "mainThemes": [
        "Tố cáo tội ác cường quyền và thần quyền miền núi",
        "Khẳng định sức sống tiềm tàng và khát vọng tự do của con người",
        "Con đường giác ngộ cách mạng tất yếu của đồng bào Tây Bắc"
      ],
      "artisticValues": [
        "Nghệ thuật miêu tả tâm lý nhân vật tinh tế qua chi tiết câm lặng và bùng nổ",
        "Ngôn ngữ kể chuyện đậm màu sắc phong tục, thiên nhiên Tây Bắc",
        "Kết cấu đối lập giữa bóng tối nô lệ và ánh sáng hồi sinh"
      ],
      "excerpts": [
        {
          "id": "ex-vcap-1",
          "heading": "Phân đoạn 1: Chân dung cô độc nơi cửa buồng nhà thống lý",
          "text": "Ở phần mở đầu, người kể chuyện đặt nhân vật Mị vào khung cảnh ngôi nhà giàu có nhưng ngột ngạt của thống lý Pá Tra. Cô gái trẻ ngày ngày ngồi quay sợi gai bên tảng đá trước cửa, dáng vẻ lặng lẽ đến mức tương phản hoàn toàn với sự ồn ã của gia đình quyền thế.",
          "note": "Chi tiết mở đầu gợi nghịch lý thân phận: tuổi trẻ bị giam hãm trong không gian tù túng."
        },
        {
          "id": "ex-vcap-2",
          "heading": "Phân đoạn 2: Món nợ truyền kiếp và sự tê liệt tinh thần",
          "text": "Vì món nợ cưới xin của cha mẹ từ trước khi Mị ra đời, cô bị bắt về làm dâu gạt nợ. Từng là cô gái Mèo yêu đời, thổi sáo hay và sẵn sàng chọn tự do hơn giàu sang, Mị dần rơi vào trạng thái cam chịu, sống lầm lũi như con rùa nuôi trong xó cửa buồng chỉ có một ô vuông mờ ánh sáng.",
          "note": "Phép so sánh căn buồng và hình ảnh con rùa cho thấy sức ép kép của cường quyền và thần quyền."
        },
        {
          "id": "ex-vcap-3",
          "heading": "Phân đoạn 3: Đêm tình mùa xuân và tiếng sáo gọi bạn",
          "text": "Không khí xuân Hồng Ngài với sắc váy hoa phơi trên mỏm đá, tiếng trẻ đùa và âm thanh sáo rủ bạn đi chơi khiến ký ức thanh xuân trong Mị trỗi dậy. Men rượu ngày Tết làm Mị nhớ lại mình còn trẻ, muốn đi chơi, nhưng sự trói buộc tàn nhẫn của A Sử ngay lập tức dập tắt khát vọng vừa chớm nở.",
          "note": "Sự giằng xé giữa khát vọng sống và thực tại bị trói đứng là đỉnh cao nghệ thuật phân tích tâm lý."
        },
        {
          "id": "ex-vcap-4",
          "heading": "Phân đoạn 4: Đêm đông cởi trói cho A Phủ và tự giải phóng",
          "text": "Những đêm mùa đông giá rét bên bếp lửa, nhìn thấy giọt nước mắt lăn trên gò má người đàn ông khỏe mạnh đang bị trói chờ chết, Mị chợt nhận ra sự đồng điệu của hai kiếp người cùng bị đày đọa. Nỗi thương người hòa cùng ý thức phản kháng giúp Mị cắt dây trói cho A Phủ rồi tự quyết định chạy thoát khỏi Hồng Ngài.",
          "note": "Hành động cắt dây mây là bước ngoặt tất yếu: cứu người cũng chính là tự cứu mình."
        }
      ],
      "edges": [
        { "from": "wn-vcap-1", "to": "wn-vcap-2", "label": "bị trói buộc bởi", "type": "conflict" },
        { "from": "wn-vcap-1", "to": "wn-vcap-3", "label": "thức tỉnh nhờ", "type": "catalyst" },
        { "from": "wn-vcap-1", "to": "wn-vcap-4", "label": "đồng cảm & giải cứu", "type": "solidarity" },
        { "from": "wn-vcap-4", "to": "wn-vcap-2", "label": "xung đột trực diện", "type": "conflict" },
        { "from": "wn-vcap-3", "to": "wn-vcap-5", "label": "dẫn tới bước ngoặt", "type": "turning" },
        { "from": "wn-vcap-5", "to": "wn-vcap-4", "label": "cùng hướng tới tự do", "type": "solidarity" }
      ],
      "emotionalArc": [
        { "label": "Làm dâu gạt nợ", "value": 28 },
        { "label": "Lầm lũi trong buồng", "value": 15 },
        { "label": "Đêm tình mùa xuân", "value": 64 },
        { "label": "Bị A Sử trói đứng", "value": 22 },
        { "label": "Thấy nước mắt A Phủ", "value": 74 },
        { "label": "Cắt dây & bỏ trốn", "value": 96 }
      ],
      "quotes": [
        { "id": "q-vcap-1", "tag": "Thân phận", "text": "Hình tượng cô gái ngồi quay sợi gai bên tảng đá trước cửa buồng nhà giàu — biểu trưng cho nỗi cô độc kéo dài." },
        { "id": "q-vcap-2", "tag": "Áp bức", "text": "Chi tiết căn buồng kín chỉ có lỗ cửa vuông mờ trắng như sương — không gian giam cầm tuổi trẻ của Mị." },
        { "id": "q-vcap-3", "tag": "Sức sống", "text": "Âm thanh tiếng sáo gọi bạn đêm xuân — chất xúc tác đánh thức ký ức và lòng ham sống." },
        { "id": "q-vcap-4", "tag": "Bước ngoặt", "text": "Giọt nước mắt của A Phủ bên bếp lửa đêm đông — điểm chạm nhân đạo chuyển hóa nỗi sợ thành dũng khí." }
      ],
      "authorId": "u-teacher-1",
      "status": "published",
      "createdAt": "2026-08-15T09:00:00.000Z",
      "updatedAt": "2026-11-28T10:00:00.000Z"
    },
    {
      "id": "w-vo-nhat",
      "title": "Vợ nhặt",
      "author": "Kim Lân",
      "year": 1955,
      "genreId": "g-truyen-ngan",
      "grade": "Lớp 12",
      "period": "Văn học 1945–1975",
      "summary": "Lấy bối cảnh nạn đói khủng khiếp năm 1945, câu chuyện anh Tràng nghèo khổ bỗng có vợ giữa xóm ngụ cư làm nổi bật tình người ấm áp và niềm tin mãnh liệt vào sự sống, vào tương lai đổi đời.",
      "mainThemes": [
        "Bức tranh hiện thực nạn đói 1945 đầy ám ảnh",
        "Vẻ đẹp tình người, lòng nhân ái giữa cảnh khốn cùng",
        "Khát vọng hạnh phúc gia đình và niềm tin hướng về cách mạng"
      ],
      "artisticValues": [
        "Xây dựng tình huống truyện độc đáo vừa éo le vừa thấm đẫm tình người",
        "Nghệ thuật đối thoại tự nhiên, hóm hỉnh mang đậm khẩu ngữ nông thôn Bắc Bộ",
        "Diễn biến tâm lý bà cụ Tứ và anh Tràng chân thực, xúc động"
      ],
      "excerpts": [
        {
          "id": "ex-vn-1",
          "heading": "Phân đoạn 1: Khung cảnh xóm ngụ cư trong bóng tối nạn đói",
          "text": "Chiều tối nơi xóm ngụ cư phủ đầy không khí ảm đạm: người đói di chuyển lặng lẽ như những bóng ma, tiếng quạ kêu thê thiết trên cây gạo và mùi khói đốt rấm lẫn mùi tử khí. Trong khung cảnh ấy, việc Tràng dẫn một người đàn bà lạ về nhà khiến cả xóm vừa ngạc nhiên vừa lo âu.",
          "note": "Bối cảnh khắc nghiệt làm nền cho sự xuất hiện kỳ lạ của niềm vui cưới hỏi."
        },
        {
          "id": "ex-vn-2",
          "heading": "Phân đoạn 2: Cuộc gặp gỡ chớp nhoáng và bốn bát bánh đúc",
          "text": "Cơ duyên vợ chồng bắt đầu từ hai lần gặp bên đường kéo xe thóc: lần đầu bằng câu hò đùa vui lấy sức, lần sau bằng bốn bát bánh đúc ăn no giữa chợ. Người phụ nữ chấp nhận theo không về làm vợ để bám víu lấy sự sống, còn Tràng tuy chột dạ trước cái đói nhưng vẫn liều lĩnh cưu mang.",
          "note": "Giá trị con người bị cái đói rẻ rúng, song lòng trắc ẩn vẫn lớn hơn nỗi sợ hãi."
        },
        {
          "id": "ex-vn-3",
          "heading": "Phân đoạn 3: Nỗi lòng ngổn ngang của bà cụ Tứ",
          "text": "Khi hiểu ra con trai nhặt được vợ, người mẹ già đi qua hàng loạt cung bậc: từ sững sờ, tủi phận thương con vì không lo nổi cưới hỏi đàng hoàng, đến mở lòng đón nhận nàng dâu mới và động viên các con hướng về những điều tốt đẹp phía trước.",
          "note": "Bà cụ Tứ là hiện thân của sự bao dung và bản năng che chở của người mẹ Việt Nam."
        },
        {
          "id": "ex-vn-4",
          "heading": "Phân đoạn 4: Bữa cơm ngày đói và hình ảnh lá cờ đỏ",
          "text": "Sáng hôm sau, căn nhà rách nát được quét dọn tinh tươm hơn. Bữa cơm đón dâu chỉ có niêu cháo loãng và nồi chè cám đắng chát nhưng vẫn ấm tình thân. Tiếng trống thúc thuế ngoài đình gợi lại hình ảnh đoàn người phá kho thóc Nhật đi dưới lá cờ đỏ, thắp lên hy vọng trong tâm trí Tràng.",
          "note": "Chi tiết nồi chè cám và lá cờ đỏ kết thúc tác phẩm theo hướng mở giàu ánh sáng."
        }
      ],
      "edges": [
        { "from": "wn-vn-1", "to": "wn-vn-2", "label": "cưu mang & gắn bó", "type": "solidarity" },
        { "from": "wn-vn-3", "to": "wn-vn-1", "label": "thương xót & vun vén", "type": "solidarity" },
        { "from": "wn-vn-3", "to": "wn-vn-2", "label": "bao dung đón nhận", "type": "solidarity" },
        { "from": "wn-vn-4", "to": "wn-vn-1", "label": "khơi mở niềm tin mới", "type": "turning" }
      ],
      "emotionalArc": [
        { "label": "U ám xóm ngụ cư", "value": 20 },
        { "label": "Chợ tỉnh bốn bát bánh đúc", "value": 45 },
        { "label": "Lo âu khi đưa vợ về", "value": 52 },
        { "label": "Bà cụ Tứ gật đầu", "value": 76 },
        { "label": "Bữa cơm chè cám", "value": 68 },
        { "label": "Hình ảnh lá cờ đỏ", "value": 92 }
      ],
      "quotes": [
        { "id": "q-vn-1", "tag": "Tình huống", "text": "Tình huống 'nhặt được vợ' giữa nạn đói 1945 — vừa bi thảm vì thân phận, vừa ngời sáng tình người." },
        { "id": "q-vn-2", "tag": "Nhân vật", "text": "Sự biến đổi của người vợ nhặt từ vẻ chao chát ngoài chợ sang nét hiền hậu, thu vén nhà cửa sáng hôm sau." },
        { "id": "q-vn-3", "tag": "Chi tiết", "text": "Nồi chè cám ngày đói — biểu tượng đắng chát của hiện thực nhưng vẫn giữ ấm mái nhà." },
        { "id": "q-vn-4", "tag": "Kết thúc", "text": "Hình ảnh đoàn người đi phá kho thóc và lá cờ đỏ trong ý nghĩ của Tràng — tín hiệu đổi đời." }
      ],
      "authorId": "u-teacher-1",
      "status": "published",
      "createdAt": "2026-08-18T09:30:00.000Z",
      "updatedAt": "2026-11-26T15:20:00.000Z"
    },
    {
      "id": "w-chiec-thuyen-ngoai-xa",
      "title": "Chiếc thuyền ngoài xa",
      "author": "Nguyễn Minh Châu",
      "year": 1983,
      "genreId": "g-truyen-ngan",
      "grade": "Lớp 12",
      "period": "Văn học sau 1975",
      "summary": "Qua chuyến thực tế của nghệ sĩ nhiếp ảnh Phùng tại vùng biển miền Trung, truyện đặt ra chiêm nghiệm sâu sắc về mối quan hệ giữa nghệ thuật và cuộc đời, đòi hỏi cái nhìn đa diện trước những nghịch lý nhân sinh.",
      "mainThemes": [
        "Khoảng cách giữa vẻ đẹp nghệ thuật thuần túy và sự thật đời sống nhọc nhằn",
        "Bi kịch bạo lực gia đình và nỗi nhẫn nhịn giàu đức hy sinh của người phụ nữ làng chài",
        "Thông điệp nhìn nhận con người và cuộc đời bằng tấm lòng thấu cảm, đa chiều"
      ],
      "artisticValues": [
        "Xây dựng tình huống nhận thức mang tính phát hiện kép đầy bất ngờ",
        "Điểm nhìn trần thuật qua nhân vật Phùng tự nhiên, giàu chất triết luận",
        "Biểu tượng tấm ảnh nghệ thuật mang nhiều tầng nghĩa suy ngẫm"
      ],
      "excerpts": [
        {
          "id": "ex-ctnx-1",
          "heading": "Phân đoạn 1: Phát hiện bức tranh mực tàu tuyệt mỹ buổi sớm",
          "text": "Sau nhiều ngày phục kích bên bãi biển sương mù, nghệ sĩ Phùng bắt gặp khung cảnh chiếc thuyền lưới vó ẩn hiện giữa màn sương hồng ban mai. Khoảnh khắc ấy đem lại cho anh rung cảm thẩm mỹ trọn vẹn, ngỡ như vừa chạm tới chân lý cái đẹp toàn bích.",
          "note": "Phát hiện thứ nhất: vẻ đẹp hài hòa từ khoảng cách xa của nghệ thuật."
        },
        {
          "id": "ex-ctnx-2",
          "heading": "Phân đoạn 2: Sự thật phũ phàng khi con thuyền cập bến",
          "text": "Ngay khi chiếc thuyền tiến sát bờ, ảo ảnh đẹp đẽ lập tức vỡ vụn trước cảnh người đàn ông thô bạo đánh đập người vợ cam chịu, còn đứa con trai lao vào bênh mẹ đầy uất ức. Nghệ sĩ Phùng sững sờ buông máy ảnh để can thiệp.",
          "note": "Phát hiện thứ hai: mặt khuất đau đớn phía sau khung hình lãng mạn."
        },
        {
          "id": "ex-ctnx-3",
          "heading": "Phân đoạn 3: Câu chuyện tại tòa án huyện và lời lý giải của người mẹ",
          "text": "Trước sự khuyên giải của chánh án Đẩu và nghệ sĩ Phùng, người đàn bà hàng chài từ chối ly hôn. Bà thẳng thắn chỉ ra thực tế khắc nghiệt trên biển: gia đình đông con cần một người đàn ông chèo chống khi sóng gió, và những khoảnh khắc yên bình hiếm hoi trên thuyền là điểm tựa để bà tiếp tục sống.",
          "note": "Cuộc đối thoại đảo ngược định kiến giản đơn của người trí thức về hạnh phúc và trách nhiệm."
        },
        {
          "id": "ex-ctnx-4",
          "heading": "Phân đoạn 4: Nỗi ám ảnh lâu dài trong tấm ảnh lịch cuối năm",
          "text": "Bức ảnh chiếc thuyền trong sương được chọn in lịch nghệ thuật và treo khắp nơi. Mỗi khi ngắm lại bức ảnh đen trắng, Phùng vẫn hình dung rõ màu hồng sương mai và bóng dáng người đàn bà bước ra từ khung hình, nhắc anh không được rời mắt khỏi nỗi vất vả của con người.",
          "note": "Nghệ thuật chân chính luôn mang theo câu hỏi trăn trở về thân phận nhân sinh."
        }
      ],
      "edges": [
        { "from": "wn-ctnx-1", "to": "wn-ctnx-3", "label": "chứng kiến & trăn trở", "type": "catalyst" },
        { "from": "wn-ctnx-2", "to": "wn-ctnx-3", "label": "bạo hành trong bế tắc", "type": "conflict" },
        { "from": "wn-ctnx-3", "to": "wn-ctnx-4", "label": "góc nhìn nhân sinh đối lập", "type": "turning" },
        { "from": "wn-ctnx-1", "to": "wn-ctnx-4", "label": "đối thoại nhận thức", "type": "solidarity" }
      ],
      "emotionalArc": [
        { "label": "Săn ảnh bình minh", "value": 60 },
        { "label": "Ngỡ ngàng trước cái đẹp", "value": 90 },
        { "label": "Sững sờ cảnh bạo lực", "value": 24 },
        { "label": "Bức xúc tại tòa án", "value": 42 },
        { "label": "Thức tỉnh bởi lời người mẹ", "value": 78 },
        { "label": "Chiêm nghiệm tấm ảnh lịch", "value": 85 }
      ],
      "quotes": [
        { "id": "q-ctnx-1", "tag": "Cái đẹp", "text": "Khung cảnh chiếc thuyền giữa màn sương pha hồng ánh mặt trời — biểu tượng vẻ đẹp cổ điển từ xa." },
        { "id": "q-ctnx-2", "tag": "Nghịch lý", "text": "Sự tương phản giữa cảnh biển toàn bích và cảnh bạo hành gia đình ngay trên bãi cát." },
        { "id": "q-ctnx-3", "tag": "Thấu cảm", "text": "Lý lẽ sống vì đàn con của người đàn bà hàng chài tại tòa án huyện — bài học nhìn đời đa diện." },
        { "id": "q-ctnx-4", "tag": "Nghệ thuật", "text": "Hình ảnh người phụ nữ bước ra từ bức ảnh đen trắng — lời nhắc về trách nhiệm của người nghệ sĩ." }
      ],
      "authorId": "u-teacher-2",
      "status": "published",
      "createdAt": "2026-08-20T10:00:00.000Z",
      "updatedAt": "2026-11-29T08:40:00.000Z"
    },
    {
      "id": "w-chi-pheo",
      "title": "Chí Phèo",
      "author": "Nam Cao",
      "year": 1941,
      "genreId": "g-truyen-ngan",
      "grade": "Lớp 11",
      "period": "Văn học 1930–1945",
      "summary": "Kiệt tác hiện thực phê phán tái hiện bi kịch bị tha hóa và bị cự tuyệt quyền làm người của người nông dân lương thiện trong xã hội thực dân nửa phong kiến qua số phận Chí Phèo.",
      "mainThemes": [
        "Lên án xã hội tàn bạo đẩy người nông dân lương thiện vào con đường lưu manh hóa",
        "Bi kịch bị cự tuyệt quyền làm người đau đớn của Chí Phèo",
        "Niềm tin nhân đạo vào bản chất lương thiện ẩn sâu trong con người"
      ],
      "artisticValues": [
        "Kết cấu vòng tròn đảo ngược trật tự thời gian giàu kịch tính",
        "Nghệ thuật điển hình hóa nhân vật sắc sảo (Bá Kiến, Chí Phèo)",
        "Ngôn ngữ trần thuật đa thanh, kết hợp độc thoại nội tâm sắc lạnh và xót thương"
      ],
      "excerpts": [
        {
          "id": "ex-cp-1",
          "heading": "Phân đoạn 1: Tiếng chửi cô độc mở đầu tác phẩm",
          "text": "Truyện mở ra bằng tiếng chửi vật vã của kẻ say giữa buổi chiều làng Vũ Đại: chửi trời, chửi đời, chửi cả làng nhưng không ai đáp lại. Tiếng chửi cho thấy sự giao tiếp đứt gãy hoàn toàn giữa nhân vật với cộng đồng.",
          "note": "Chi tiết mở đầu mang hình thức gây gổ nhưng bản chất là tiếng kêu tuyệt vọng đòi được thừa nhận."
        },
        {
          "id": "ex-cp-2",
          "heading": "Phân đoạn 2: Quá trình lưu manh hóa sau án tù vô cớ",
          "text": "Xuất thân là đứa trẻ mồ côi lớn lên trong sự cưu mang của dân làng, Chí từng là chàng trai hiền lành có ước mơ giản dị. Chỉ vì cơn ghen vô lý của Bá Kiến, anh bị đẩy vào nhà tù thực dân và trở về trong hình hài lẫn nhân tính bị biến dạng, biến thành tay sai rạch mặt ăn vạ.",
          "note": "Nhà tù và thủ đoạn cai trị của Bá Kiến đã bẻ gãy nhân phẩm người nông dân."
        },
        {
          "id": "ex-cp-3",
          "heading": "Phân đoạn 3: Bát cháo hành và sự thức tỉnh lương tri",
          "text": "Cuộc gặp gỡ với Thị Nở đem đến cho Chí bữa ăn ấm nóng tình người đầu tiên không phải cướp giật mới có. Hương vị bát cháo hành đánh thức ký ức thiện lương, khiến anh bỗng thèm được làm hòa với mọi người và hy vọng mở lại cánh cửa trở về cuộc đời bình thường.",
          "note": "Bát cháo hành là biểu tượng nhỏ bé nhưng có sức mạnh hồi sinh nhân tính."
        },
        {
          "id": "ex-cp-4",
          "heading": "Phân đoạn 4: Lời từ chối của bà cô và bi kịch tự sát",
          "text": "Khi định kiến xã hội qua lời ngăn cản của bà cô Thị Nở khép lại con đường hoàn lương, Chí Phèo rơi vào tuyệt vọng cùng cực. Anh tìm đến nhà Bá Kiến đòi quyền làm người lương thiện, kết thúc kẻ thù rồi tự kết liễu đời mình trên ngưỡng cửa bi kịch.",
          "note": "Câu hỏi nhức nhối về quyền làm người lương thiện đạt đến đỉnh điểm nhân đạo."
        }
      ],
      "edges": [
        { "from": "wn-cp-1", "to": "wn-cp-2", "label": "bị đẩy vào lưu manh", "type": "conflict" },
        { "from": "wn-cp-1", "to": "wn-cp-3", "label": "thức tỉnh nhân tính nhờ", "type": "catalyst" },
        { "from": "wn-cp-3", "to": "wn-cp-4", "label": "bị ngăn cản bởi định kiến", "type": "conflict" },
        { "from": "wn-cp-4", "to": "wn-cp-1", "label": "đẩy tới bi kịch kết thúc", "type": "turning" }
      ],
      "emotionalArc": [
        { "label": "Canh điền hiền lành", "value": 72 },
        { "label": "Ra tù hóa quỷ dữ", "value": 18 },
        { "label": "Tiếng chửi cô độc", "value": 26 },
        { "label": "Tỉnh dậy sau bát cháo hành", "value": 88 },
        { "label": "Bị Thị Nở từ chối", "value": 14 },
        { "label": "Đòi quyền làm người", "value": 40 }
      ],
      "quotes": [
        { "id": "q-cp-1", "tag": "Cô độc", "text": "Tiếng chửi giữa làng Vũ Đại không ai đáp — bi kịch bị tước mất tư cách thành viên cộng đồng." },
        { "id": "q-cp-2", "tag": "Thức tỉnh", "text": "Bát cháo hành nóng của Thị Nở — lần đầu tiên nhân vật được cho đi mà không cần dọa nạt." },
        { "id": "q-cp-3", "tag": "Khát vọng", "text": "Niềm mong mỏi giản dị được làm hòa với mọi người để trở lại làm người lương thiện." },
        { "id": "q-cp-4", "tag": "Bi kịch", "text": "Lời chất vấn cuối cùng về con đường hoàn lương trước khi kết thúc cuộc đời." }
      ],
      "authorId": "u-teacher-2",
      "status": "published",
      "createdAt": "2026-08-22T10:15:00.000Z",
      "updatedAt": "2026-11-24T11:30:00.000Z"
    },
    {
      "id": "w-tay-tien",
      "title": "Tây Tiến",
      "author": "Quang Dũng",
      "year": 1948,
      "genreId": "g-tho-khang-chien",
      "grade": "Lớp 12",
      "period": "Văn học 1945–1975",
      "summary": "Bài thơ là khúc hồi ức hào hoa, bi tráng về đoàn quân Tây Tiến và thiên nhiên miền Tây Bắc hùng vĩ, khắc nghiệt mà thơ mộng trong những năm đầu kháng chiến chống Pháp.",
      "mainThemes": [
        "Nỗi nhớ da diết thiên nhiên miền Tây dữ dội mà trữ tình",
        "Chân dung người lính trẻ trí thức Hà thành hào hoa, lãng mạn và quả cảm",
        "Tinh thần bi tráng trước gian khổ và sự hy sinh vì Tổ quốc"
      ],
      "artisticValues": [
        "Sự kết hợp hài hòa giữa cảm hứng lãng mạn và tinh thần bi tráng",
        "Ngôn ngữ tạo hình giàu nhạc tính, phối hợp thanh trắc gân guốc và thanh bằng êm ả",
        "Bút pháp tương phản tài hoa giữa cái dữ dội và cái thơ mộng"
      ],
      "excerpts": [
        {
          "id": "ex-tt-1",
          "heading": "Đoạn 1: Nỗi nhớ chặng đường hành quân miền Tây Bắc",
          "text": "Mạch thơ mở đầu bằng tiếng gọi tha thiết hướng về dòng sông Mã và núi rừng Tây Bắc chìm trong sương. Những địa danh lạ mà thân thuộc nối tiếp nhau cùng dốc núi dựng đứng, thác gầm và cơn sốt rét hành quân khắc họa chặng đường đầy thử thách nhưng vẫn phảng phất nét tinh nghịch trẻ trung.",
          "note": "Sự xen kẽ thanh điệu tạo cảm giác gập ghềnh của địa hình rồi mở ra khoảng lặng ấm áp ở Mai Châu."
        },
        {
          "id": "ex-tt-2",
          "heading": "Đoạn 2: Đêm liên hoan doanh trại và cảnh sông nước Châu Mộc",
          "text": "Ký ức chuyển sang bức tranh lung linh ánh đuốc của đêm hội văn nghệ thắm tình quân dân miền sơn cước, rồi lắng lại trong không gian sương khói buổi chiều trên dòng sông Châu Mộc với dáng hoa đong đưa và nhịp chèo độc mộc.",
          "note": "Đoạn thơ giàu chất nhạc và họa, làm dịu đi sự khốc liệt của chiến tranh."
        },
        {
          "id": "ex-tt-3",
          "heading": "Đoạn 3: Chân dung bi tráng của người lính Tây Tiến",
          "text": "Tượng đài người lính hiện lên với diện mạo khắc khổ do bệnh tật nơi rừng sâu nhưng ánh mắt vẫn rực cháy khí phách và trái tim vẫn hướng về giấc mộng hào hoa nơi phố cũ. Sự hy sinh được nâng tầm trang trọng qua những từ Hán Việt cổ kính và âm thanh sông Mã gầm vang tiễn đưa.",
          "note": "Bi mà không lụy: cái chết hóa thành bất tử cùng non sông."
        },
        {
          "id": "ex-tt-4",
          "heading": "Đoạn 4: Lời thề gắn bó trọn đời với miền Tây",
          "text": "Khép lại bài thơ là lời khẳng định ý chí lên đường không hẹn ngày về của cả một thế hệ thanh niên, để lại tâm hồn gắn chặt với mùa xuân năm xưa bên dòng sông biên cương.",
          "note": "Âm hưởng lắng sâu, ngân vang lý tưởng sống cao đẹp của tuổi trẻ."
        }
      ],
      "edges": [
        { "from": "wn-tt-1", "to": "wn-tt-2", "label": "vượt qua gian khổ của", "type": "conflict" },
        { "from": "wn-tt-1", "to": "wn-tt-3", "label": "lưu giữ ký ức tại", "type": "catalyst" },
        { "from": "wn-tt-2", "to": "wn-tt-4", "label": "tạo nên vẻ đẹp bi tráng", "type": "turning" }
      ],
      "emotionalArc": [
        { "label": "Nỗi nhớ Sông Mã", "value": 70 },
        { "label": "Đèo cao vực thẳm", "value": 48 },
        { "label": "Đêm hội đuốc hoa", "value": 85 },
        { "label": "Chiều sương Châu Mộc", "value": 78 },
        { "label": "Chân dung bi tráng", "value": 92 },
        { "label": "Lời thề không hẹn về", "value": 88 }
      ],
      "quotes": [
        { "id": "q-tt-1", "tag": "Địa hình", "text": "Bút pháp phối thanh trắc liên tiếp diễn tả độ cao hiểm trở của núi đèo miền Tây." },
        { "id": "q-tt-2", "tag": "Lãng mạn", "text": "Khung cảnh đêm liên hoan rực sáng ánh đuốc và điệu múa truyền thống của đồng bào vùng cao." },
        { "id": "q-tt-3", "tag": "Bi tráng", "text": "Hệ thống từ Hán Việt trang nghiêm tôn vinh sự ngã xuống thanh thản của người chiến sĩ." },
        { "id": "q-tt-4", "tag": "Lý tưởng", "text": "Tâm thế ra đi không tiếc tuổi xuân, để lại hồn thơ gắn bó với mảnh đất Tây Tiến." }
      ],
      "authorId": "u-teacher-1",
      "status": "published",
      "createdAt": "2026-08-25T11:00:00.000Z",
      "updatedAt": "2026-11-27T16:00:00.000Z"
    },
    {
      "id": "w-song",
      "title": "Sóng",
      "author": "Xuân Quỳnh",
      "year": 1967,
      "genreId": "g-tho-tru-tinh",
      "grade": "Lớp 12",
      "period": "Văn học 1945–1975",
      "summary": "Qua hình tượng ẩn dụ sóng và em sóng đôi xuyên suốt bài thơ, Xuân Quỳnh thể hiện tâm hồn phụ nữ vừa đằm thắm, thiết tha vừa chủ động, khát khao tình yêu thủy chung vĩnh cửu.",
      "mainThemes": [
        "Những cung bậc đối cực nhưng thống nhất trong tâm trạng người phụ nữ đang yêu",
        "Khát vọng tìm hiểu cội nguồn tình yêu và nỗi nhớ thường trực",
        "Ước nguyện hóa thân bất tử vào tình yêu lớn lao của cuộc đời"
      ],
      "artisticValues": [
        "Thể thơ năm chữ nhịp nhàng mô phỏng nhịp vỗ bất tận của sóng biển",
        "Hình tượng sóng mang cấu trúc song hành - hòa nhập với cái tôi trữ tình",
        "Ngôn ngữ mộc mạc, trong sáng mà giàu chiều sâu triết lý về thời gian"
      ],
      "excerpts": [
        {
          "id": "ex-s-1",
          "heading": "Khổ 1–2: Trạng thái đối cực và khát vọng vươn xa",
          "text": "Ngay từ hai khổ đầu, hình ảnh con sóng hiện lên với những trạng thái trái ngược: dữ dội và dịu êm, ồn ào và lặng lẽ. Giống như hành trình sông tìm ra bể lớn, người phụ nữ chủ động vượt qua giới hạn chật hẹp để tìm đến tình yêu xứng đáng.",
          "note": "Quan niệm tình yêu hiện đại: không cam chịu thụ động mà tự đi tìm sự đồng điệu."
        },
        {
          "id": "ex-s-2",
          "heading": "Khổ 3–4: Nỗi trăn trở đi tìm cội nguồn tình yêu",
          "text": "Đứng trước đại dương bao la, nhân vật trữ tình tự hỏi sóng bắt đầu từ đâu và gió khởi nguồn lúc nào, để rồi nhận ra tình yêu cũng mang vẻ bí ẩn tự nhiên không thể giải thích bằng lý trí khô cứng.",
          "note": "Câu hỏi bỏ ngỏ thể hiện sự thành thực đáng yêu của tâm hồn đang yêu."
        },
        {
          "id": "ex-s-3",
          "heading": "Khổ 5–7: Nỗi nhớ sâu thẳm và lòng thủy chung son sắt",
          "text": "Nỗi nhớ trong tình yêu lan tỏa từ mặt nước đến lòng sâu, xuyên qua cả ngày và đêm, hiện hữu ngay cả trong giấc mơ. Giữa bao biến động phương hướng, trái tim vẫn kiên định hướng về một bến bờ duy nhất.",
          "note": "Nhịp thơ dồn dập khắc họa cường độ cảm xúc mãnh liệt và lòng chung thủy."
        },
        {
          "id": "ex-s-4",
          "heading": "Khổ 8–9: Ý thức về thời gian và khát vọng vĩnh cửu hóa tình yêu",
          "text": "Trước sự hữu hạn của đời người và năm tháng trôi nhanh, nhà thơ bày tỏ ước muốn được tan vào biển lớn tình yêu để hóa thành trăm con sóng nhỏ vỗ mãi ngàn năm.",
          "note": "Chiều sâu triết lý nhân văn: lấy sự hòa nhập cộng đồng làm phương thức vượt lên thời gian."
        }
      ],
      "edges": [
        { "from": "wn-s-1", "to": "wn-s-2", "label": "song hành & soi chiếu", "type": "solidarity" },
        { "from": "wn-s-2", "to": "wn-s-3", "label": "định hướng vượt qua", "type": "turning" },
        { "from": "wn-s-1", "to": "wn-s-3", "label": "chuyển hóa nỗi âu lo", "type": "catalyst" }
      ],
      "emotionalArc": [
        { "label": "Băn khoăn đối cực", "value": 58 },
        { "label": "Khát vọng ra khơi", "value": 74 },
        { "label": "Tự vấn cội nguồn", "value": 62 },
        { "label": "Nỗi nhớ ngày đêm", "value": 86 },
        { "label": "Tin vào lòng thủy chung", "value": 82 },
        { "label": "Ước nguyện hóa thân", "value": 95 }
      ],
      "quotes": [
        { "id": "q-s-1", "tag": "Ẩn dụ", "text": "Cặp tính từ tương phản mô tả cung bậc đa dạng nhưng thống nhất trong tâm trạng yêu." },
        { "id": "q-s-2", "tag": "Chủ động", "text": "Hình tượng dòng sông tìm ra đại dương — tiếng nói giải phóng tình cảm của phụ nữ hiện đại." },
        { "id": "q-s-3", "tag": "Thủy chung", "text": "Sự khẳng định phương hướng duy nhất giữa muôn trùng sóng gió cuộc đời." },
        { "id": "q-s-4", "tag": "Khát vọng", "text": "Ước muốn hóa thân thành trăm con sóng nhỏ để tình yêu trường tồn cùng năm tháng." }
      ],
      "authorId": "u-teacher-1",
      "status": "archived",
      "createdAt": "2026-08-28T11:30:00.000Z",
      "updatedAt": "2026-11-30T09:10:00.000Z"
    }
  ],
  "characters": [
    {
      "id": "ch-mi",
      "workId": "w-vo-chong-a-phu",
      "name": "Mị",
      "role": "Nhân vật trung tâm",
      "traits": ["Yêu tự do", "Chịu đựng âm thầm", "Sức sống tiềm tàng mãnh liệt"],
      "description": "Cô gái Mèo tài hoa bị ép làm dâu gạt nợ, trải qua hành trình từ tê liệt tinh thần đến bừng tỉnh và tự giải phóng.",
      "status": "active",
      "createdAt": "2026-08-15T10:00:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "ch-a-phu",
      "workId": "w-vo-chong-a-phu",
      "name": "A Phủ",
      "role": "Nhân vật đồng hành",
      "traits": ["Gan góc", "Cường tráng", "Khao khát công lý"],
      "description": "Chàng trai nghèo dũng cảm chống lại cường quyền, trở thành nguồn đồng cảm giúp Mị cắt dây trói vượt ngục.",
      "status": "active",
      "createdAt": "2026-08-15T10:05:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "ch-trang",
      "workId": "w-vo-nhat",
      "name": "Anh Tràng",
      "role": "Nhân vật trung tâm",
      "traits": ["Mộc mạc", "Giàu lòng trắc ẩn", "Lạc quan hướng thiện"],
      "description": "Người lao động nghèo xóm ngụ cư sẵn sàng cưu mang người phụ nữ đói khổ và tìm thấy trách nhiệm gia đình.",
      "status": "active",
      "createdAt": "2026-08-18T10:00:00.000Z",
      "updatedAt": "2026-10-02T08:00:00.000Z"
    },
    {
      "id": "ch-ba-cu-tu",
      "workId": "w-vo-nhat",
      "name": "Bà cụ Tứ",
      "role": "Nhân vật điểm tựa tinh thần",
      "traits": ["Thương con", "Bao dung", "Giàu niềm tin vào tương lai"],
      "description": "Người mẹ già từng trải, dù lo âu trước cái đói vẫn mở lòng đón nhận nàng dâu mới bằng tất cả sự ấm áp.",
      "status": "active",
      "createdAt": "2026-08-18T10:10:00.000Z",
      "updatedAt": "2026-10-02T08:00:00.000Z"
    },
    {
      "id": "ch-nguoi-dan-ba",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "name": "Người đàn bà hàng chài",
      "role": "Nhân vật trung tâm tư tưởng",
      "traits": ["Nhẫn nhịn", "Từng trải sâu sắc", "Hy sinh trọn vẹn vì con"],
      "description": "Người mẹ vùng biển chấp nhận đòn roi trong thầm lặng nhưng lại sở hữu cái nhìn thấu đáo về lẽ sống sinh tồn.",
      "status": "active",
      "createdAt": "2026-08-20T11:00:00.000Z",
      "updatedAt": "2026-10-03T08:00:00.000Z"
    },
    {
      "id": "ch-chi-pheo",
      "workId": "w-chi-pheo",
      "name": "Chí Phèo",
      "role": "Nhân vật bi kịch trung tâm",
      "traits": ["Bản chất lương thiện", "Bị tha hóa", "Khát khao làm người"],
      "description": "Từ anh canh điền hiền lành bị đẩy thành kẻ lưu manh, thức tỉnh nhờ bát cháo hành rồi gục ngã trước định kiến.",
      "status": "active",
      "createdAt": "2026-08-22T11:00:00.000Z",
      "updatedAt": "2026-10-04T08:00:00.000Z"
    },
    {
      "id": "ch-phung",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "name": "Nghệ sĩ Phùng",
      "role": "Nhân vật người kể chuyện",
      "traits": ["Nhạy cảm cái đẹp", "Chính trực", "Tự phản tỉnh sâu sắc"],
      "description": "Người nhiếp ảnh gia đi từ rung động thuần túy nghệ thuật đến nhận thức trưởng thành về trách nhiệm nhân sinh.",
      "status": "active",
      "createdAt": "2026-08-20T11:15:00.000Z",
      "updatedAt": "2026-10-04T08:30:00.000Z"
    }
  ],
  "workNodes": [
    {
      "id": "wn-vcap-1",
      "workId": "w-vo-chong-a-phu",
      "type": "character",
      "label": "Mị",
      "subtitle": "Sức sống tiềm tàng",
      "x": 180,
      "y": 140,
      "excerptId": "ex-vcap-1",
      "roleText": "Nhân vật trung tâm chịu hai tầng áp bức cường quyền và thần quyền.",
      "traits": ["Tài hoa", "Tâm lý âm thầm mà dữ dội", "Khao khát tự do"],
      "artSignificance": "Tiêu biểu cho nghệ thuật khắc họa diễn biến nội tâm từ tê liệt đến bùng nổ của Tô Hoài.",
      "quote": "Ngồi quay sợi gai bên tảng đá trước cửa buồng nhà thống lý như hình ảnh đối lập tuổi trẻ và ngục tù.",
      "status": "active",
      "createdAt": "2026-08-15T12:00:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-vcap-2",
      "workId": "w-vo-chong-a-phu",
      "type": "conflict",
      "label": "Ách thống lý Pá Tra",
      "subtitle": "Cường quyền & Thần quyền",
      "x": 420,
      "y": 90,
      "excerptId": "ex-vcap-2",
      "roleText": "Thế lực phong kiến miền núi dùng nợ truyền kiếp và ma trình để trói buộc đời người.",
      "traits": ["Tàn bạo", "Tham lam", "Nhân danh thần linh"],
      "artSignificance": "Tạo nên mâu thuẫn giai cấp gay gắt thúc đẩy hành động phản kháng tất yếu.",
      "quote": "Món nợ từ đời cha mẹ biến Mị thành con dâu gạt nợ suốt đời trong căn buồng tăm tối.",
      "status": "active",
      "createdAt": "2026-08-15T12:05:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-vcap-3",
      "workId": "w-vo-chong-a-phu",
      "type": "symbol",
      "label": "Tiếng sáo đêm xuân",
      "subtitle": "Biểu tượng khát vọng sống",
      "x": 190,
      "y": 330,
      "excerptId": "ex-vcap-3",
      "roleText": "Âm thanh nghệ thuật mang ký ức tuổi trẻ đánh thức tâm hồn đang ngủ quên của Mị.",
      "traits": ["Tha thiết", "Lặp lại theo tầng bậc cảm xúc", "Gọi bạn tình"],
      "artSignificance": "Chuyển hóa không gian ngoại cảnh thành diễn biến tâm lý bên trong nhân vật.",
      "quote": "Tiếng sáo rủ bạn đi chơi vọng từ đầu núi len lỏi vào tâm thức Mị trong đêm tình mùa xuân.",
      "status": "active",
      "createdAt": "2026-08-15T12:10:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-vcap-4",
      "workId": "w-vo-chong-a-phu",
      "type": "character",
      "label": "A Phủ",
      "subtitle": "Nước mắt & Phản kháng",
      "x": 620,
      "y": 230,
      "excerptId": "ex-vcap-4",
      "roleText": "Người lao động nghèo hiên ngang nhưng rơi vào cảnh bị trói chờ chết bên bếp lửa.",
      "traits": ["Mạnh mẽ", "Chính trực", "Gợi lòng thương người"],
      "artSignificance": "Giọt nước mắt của A Phủ là điểm chạm nhân đạo mở khóa hành động cho Mị.",
      "quote": "Dòng nước mắt lấp lánh trên gò má đen xạm đánh thức nhận thức cùng cảnh ngộ của Mị.",
      "status": "active",
      "createdAt": "2026-08-15T12:15:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-vcap-5",
      "workId": "w-vo-chong-a-phu",
      "type": "event",
      "label": "Cắt dây cứu A Phủ",
      "subtitle": "Bước ngoặt tự giải phóng",
      "x": 430,
      "y": 340,
      "excerptId": "ex-vcap-4",
      "roleText": "Cao trào hành động khi Mị vượt qua nỗi sợ thần quyền để cứu người và tự cứu mình.",
      "traits": ["Quyết liệt", "Bất ngờ mà hợp lý", "Mở ra chân trời mới"],
      "artSignificance": "Kết tinh chủ nghĩa nhân đạo và tư tưởng cách mạng trong văn xuôi 1945–1975.",
      "quote": "Nhát dao cắt đứt sợi dây mây đưa cả hai con người rời khỏi bóng tối Hồng Ngài đến với Phiềng Sa.",
      "status": "active",
      "createdAt": "2026-08-15T12:20:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-vn-1",
      "workId": "w-vo-nhat",
      "type": "character",
      "label": "Anh Tràng",
      "subtitle": "Tình người giữa nạn đói",
      "x": 200,
      "y": 150,
      "excerptId": "ex-vn-2",
      "roleText": "Nhân vật trung tâm đại diện cho lòng nhân ái tự nhiên của người lao động nghèo.",
      "traits": ["Chất phác", "Hào phóng trong cái nghèo", "Biết lo toan khi có gia đình"],
      "artSignificance": "Làm sáng tỏ bản chất tốt đẹp của con người ngay trước ngưỡng cửa cái chết.",
      "quote": "Sau bốn bát bánh đúc nơi chợ tỉnh, Tràng đưa người đàn bà xa lạ về làm bạn trăm năm.",
      "status": "active",
      "createdAt": "2026-08-18T12:00:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-vn-2",
      "workId": "w-vo-nhat",
      "type": "character",
      "label": "Người vợ nhặt",
      "subtitle": "Khát vọng sống & Đổi thay",
      "x": 580,
      "y": 150,
      "excerptId": "ex-vn-2",
      "roleText": "Phản ánh thân phận bọt bèo trong nạn đói nhưng khao khát mái ấm đàng hoàng.",
      "traits": ["Bám víu sự sống", "Ý tứ", "Đảm đang thu vén"],
      "artSignificance": "Sự chuyển biến từ vẻ sưng sỉa sang hiền hậu chứng minh sức mạnh cảm hóa của tình thương.",
      "quote": "Buổi sáng sau đêm tân hôn, cô dậy sớm quét dọn sân vườn và chuẩn bị bữa cơm cùng mẹ chồng.",
      "status": "active",
      "createdAt": "2026-08-18T12:05:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-vn-3",
      "workId": "w-vo-nhat",
      "type": "character",
      "label": "Bà cụ Tứ",
      "subtitle": "Người mẹ bao dung",
      "x": 390,
      "y": 95,
      "excerptId": "ex-vn-3",
      "roleText": "Điểm tựa tinh thần giúp cuộc hôn nhân éo le trở nên ấm áp, thiêng liêng.",
      "traits": ["Thấu hiểu", "Giàu đức hy sinh", "Lạc quan"],
      "artSignificance": "Khắc họa chiều sâu nhân đạo qua diễn biến nội tâm vừa xót xa vừa nhân hậu.",
      "quote": "Bà mẹ nén tiếng thở dài, nhẹ nhàng chúc các con hòa thuận rồi dọn nồi chè cám đãi dâu mới.",
      "status": "active",
      "createdAt": "2026-08-18T12:10:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-vn-4",
      "workId": "w-vo-nhat",
      "type": "symbol",
      "label": "Nồi chè cám & Lá cờ đỏ",
      "subtitle": "Hiện thực & Hy vọng",
      "x": 390,
      "y": 330,
      "excerptId": "ex-vn-4",
      "roleText": "Hai hình ảnh đối lập tạo nên dư âm kết thúc: cái đói hiện tại và ánh sáng ngày mai.",
      "traits": ["Đắng chát hiện thực", "Rực sáng niềm tin", "Kết cấu mở"],
      "artSignificance": "Thể hiện khuynh hướng sử thi lạc quan hướng về cuộc khởi nghĩa phá kho thóc.",
      "quote": "Trong tâm trí Tràng hiện lên cảnh đoàn người đói tiến về phía trước dưới lá cờ đỏ sao vàng.",
      "status": "active",
      "createdAt": "2026-08-18T12:15:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-ctnx-1",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "type": "character",
      "label": "Nghệ sĩ Phùng",
      "subtitle": "Hành trình nhận thức",
      "x": 190,
      "y": 150,
      "excerptId": "ex-ctnx-1",
      "roleText": "Nhân vật trải nghiệm hai phát hiện đối lập giữa vẻ đẹp nghệ thuật và nỗi đau cuộc đời.",
      "traits": ["Say mê cái đẹp", "Trung thực", "Biết tự vấn"],
      "artSignificance": "Đại diện cho cái nhìn cần sự tỉnh táo của người nghệ sĩ trước hiện thực.",
      "quote": "Khoảnh khắc thu vào ống kính dáng thuyền trong sương mai khiến anh tưởng đã chạm tới chân lý cái đẹp.",
      "status": "active",
      "createdAt": "2026-08-20T12:00:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-ctnx-2",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "type": "conflict",
      "label": "Bạo lực trên bãi biển",
      "subtitle": "Sự thật đằng sau khung hình",
      "x": 580,
      "y": 120,
      "excerptId": "ex-ctnx-2",
      "roleText": "Xung đột gia đình bắt nguồn từ cảnh nghèo túng, đông con và sự bế tắc mưu sinh.",
      "traits": ["Thô bạo", "Phản ánh cái ác sinh ra từ cái đói", "Gây chấn động"],
      "artSignificance": "Phá vỡ ảo ảnh thẩm mỹ thuần túy, đặt nghệ thuật đối mặt trực tiếp với đời sống.",
      "quote": "Cảnh người chồng đánh vợ ngay trước mặt đứa con trai nhỏ làm vỡ tan cảm xúc lãng mạn ban đầu.",
      "status": "active",
      "createdAt": "2026-08-20T12:05:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-ctnx-3",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "type": "character",
      "label": "Người đàn bà hàng chài",
      "subtitle": "Chiều sâu thấu hiểu",
      "x": 420,
      "y": 310,
      "excerptId": "ex-ctnx-3",
      "roleText": "Nhân vật mang triết lý sống thấm thía, làm thay đổi suy nghĩ của cả Phùng và Đẩu.",
      "traits": ["Nhẫn nhục", "Giàu tình mẫu tử", "Sắc sảo thực tế"],
      "artSignificance": "Khẳng định vẻ đẹp khuất lấp bên trong ngoại hình lam lũ của người phụ nữ lao động.",
      "quote": "Tại tòa án huyện, bà giải thích lý do phải giữ gia đình vẹn nguyên để chèo chống con thuyền vượt sóng.",
      "status": "active",
      "createdAt": "2026-08-20T12:10:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-ctnx-4",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "type": "symbol",
      "label": "Tấm ảnh lịch cuối năm",
      "subtitle": "Nghệ thuật gắn với nhân sinh",
      "x": 190,
      "y": 340,
      "excerptId": "ex-ctnx-4",
      "roleText": "Vật chứng thẩm mỹ mang theo ký ức không thể phai mờ về thân phận con người.",
      "traits": ["Đa nghĩa", "Gợi suy ngẫm", "Kết nối nghệ thuật - đời thực"],
      "artSignificance": "Đúc kết thông điệp: không thể nhìn cuộc đời một chiều đơn giản.",
      "quote": "Trong tấm ảnh đen trắng treo tường, Phùng luôn nhìn thấy bóng dáng người phụ nữ lam lũ bước ra.",
      "status": "active",
      "createdAt": "2026-08-20T12:15:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-cp-1",
      "workId": "w-chi-pheo",
      "type": "character",
      "label": "Chí Phèo",
      "subtitle": "Bi kịch bị cự tuyệt làm người",
      "x": 190,
      "y": 150,
      "excerptId": "ex-cp-1",
      "roleText": "Hình tượng điển hình cho số phận người nông dân bị đẩy vào con đường tha hóa.",
      "traits": ["Từng lương thiện", "Cô độc tột cùng", "Thèm được làm hòa"],
      "artSignificance": "Đặt ra vấn đề nhân bản sâu sắc về quyền được sống lương thiện.",
      "quote": "Tiếng chửi không ai đáp mở đầu câu chuyện đã báo trước bi kịch bị gạt ra ngoài xã hội loài người.",
      "status": "active",
      "createdAt": "2026-08-22T12:00:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-cp-2",
      "workId": "w-chi-pheo",
      "type": "conflict",
      "label": "Bá Kiến & Nhà tù",
      "subtitle": "Thủ phạm hủy diệt nhân tính",
      "x": 580,
      "y": 130,
      "excerptId": "ex-cp-2",
      "roleText": "Cường hào nông thôn kết hợp bộ máy nhà tù biến người hiền lành thành công cụ gây án.",
      "traits": ["Xảo quyệt", "Mềm nắn rắn buông", "Tàn nhẫn"],
      "artSignificance": "Vạch trần cơ chế xã hội thực dân nửa phong kiến đẻ ra hiện tượng Chí Phèo.",
      "quote": "Từ một thanh niên hiền lành đi ở, Chí bị tống giam oan rồi trở về như một con người hoàn toàn khác.",
      "status": "active",
      "createdAt": "2026-08-22T12:05:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-cp-3",
      "workId": "w-chi-pheo",
      "type": "symbol",
      "label": "Bát cháo hành Thị Nở",
      "subtitle": "Tình thương hồi sinh lương tri",
      "x": 380,
      "y": 310,
      "excerptId": "ex-cp-3",
      "roleText": "Chi tiết nhỏ bé đánh thức phần người thiện lương bị chôn vùi suốt nhiều năm.",
      "traits": ["Bình dị", "Ấm áp", "Giàu sức gợi"],
      "artSignificance": "Thể hiện niềm tin mãnh liệt của Nam Cao vào bản chất tốt đẹp của con người.",
      "quote": "Hương vị bát cháo hành khiến Chí xúc động rơi nước mắt và khao khát trở lại làm người hiền.",
      "status": "active",
      "createdAt": "2026-08-22T12:10:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-cp-4",
      "workId": "w-chi-pheo",
      "type": "event",
      "label": "Đòi lương thiện & Tự sát",
      "subtitle": "Đỉnh điểm bi kịch",
      "x": 620,
      "y": 330,
      "excerptId": "ex-cp-4",
      "roleText": "Phản ứng tuyệt vọng khi định kiến xã hội chặn đứng cánh cửa hoàn lương.",
      "traits": ["Đau đớn", "Tỉnh táo bất ngờ", "Kết thúc ám ảnh"],
      "artSignificance": "Chứng minh bi kịch tinh thần còn lớn hơn nỗi khổ vật chất.",
      "quote": "Sau lời ngăn cấm của bà cô Thị Nở, Chí nhận ra không ai cho phép mình được làm người lương thiện.",
      "status": "active",
      "createdAt": "2026-08-22T12:15:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-tt-1",
      "workId": "w-tay-tien",
      "type": "character",
      "label": "Người lính Tây Tiến",
      "subtitle": "Hào hoa & Bi tráng",
      "x": 200,
      "y": 170,
      "excerptId": "ex-tt-3",
      "roleText": "Hình tượng tập thể tuổi trẻ Hà thành vừa mang nét lãng mạn vừa sẵn sàng hy sinh.",
      "traits": ["Oai phong", "Tâm hồn mộng mơ", "Bất khuất"],
      "artSignificance": "Tạo nên tượng đài nghệ thuật độc đáo của thơ kháng chiến chống Pháp.",
      "quote": "Dù thiếu thốn quân trang và đối mặt bệnh tật, dáng vẻ người chiến sĩ vẫn hiên ngang và giàu mơ mộng.",
      "status": "active",
      "createdAt": "2026-08-25T12:00:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-tt-2",
      "workId": "w-tay-tien",
      "type": "conflict",
      "label": "Núi rừng hiểm trở",
      "subtitle": "Dốc đèo & Sốt rét",
      "x": 580,
      "y": 140,
      "excerptId": "ex-tt-1",
      "roleText": "Thiên nhiên miền Tây hùng vĩ nhưng đầy đe dọa thử thách ý chí đoàn quân.",
      "traits": ["Cheo leo", "Hoang sơ", "Khắc nghiệt"],
      "artSignificance": "Làm nền tôn vinh tầm vóc sử thi của người lính vượt lên gian khổ.",
      "quote": "Những dốc núi dựng đứng khuất lấp trong mây và tiếng thác gầm tạo thử thách thường trực.",
      "status": "active",
      "createdAt": "2026-08-25T12:05:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-tt-3",
      "workId": "w-tay-tien",
      "type": "symbol",
      "label": "Đêm hội & Châu Mộc",
      "subtitle": "Chất thơ mộng Tây Bắc",
      "x": 230,
      "y": 330,
      "excerptId": "ex-tt-2",
      "roleText": "Khoảng lặng trữ tình thắm tình quân dân giữa những ngày hành quân mệt nhoài.",
      "traits": ["Lung linh", "Giàu nhạc điệu", "Trữ tình"],
      "artSignificance": "Cân bằng cảm xúc bi tráng bằng vẻ đẹp thơ mộng đặc trưng của Quang Dũng.",
      "quote": "Ánh đuốc bập bùng trong doanh trại cùng chiều sương trên dòng sông trở thành kỷ niệm không quên.",
      "status": "active",
      "createdAt": "2026-08-25T12:10:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-tt-4",
      "workId": "w-tay-tien",
      "type": "event",
      "label": "Khúc độc hành sông Mã",
      "subtitle": "Bất tử hóa sự hy sinh",
      "x": 560,
      "y": 330,
      "excerptId": "ex-tt-3",
      "roleText": "Cách miêu tả cái chết trang nghiêm, gắn liền với tiếng gầm sông núi.",
      "traits": ["Trang trọng", "Không bi lụy", "Hùng tráng"],
      "artSignificance": "Minh chứng tiêu biểu cho cảm hứng bi tráng trong thơ ca cách mạng.",
      "quote": "Sông Mã tiễn đưa người chiến sĩ vào cõi bất tử bằng âm hưởng hùng thiêng của núi rừng.",
      "status": "active",
      "createdAt": "2026-08-25T12:15:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-s-1",
      "workId": "w-song",
      "type": "symbol",
      "label": "Hình tượng Sóng",
      "subtitle": "Ẩn dụ trái tim đang yêu",
      "x": 210,
      "y": 170,
      "excerptId": "ex-s-1",
      "roleText": "Hình tượng thiên nhiên mang nhịp điệu vĩnh hằng soi chiếu tâm trạng con người.",
      "traits": ["Đa trạng thái", "Chủ động", "Bền bỉ"],
      "artSignificance": "Tạo cấu trúc song hành độc đáo xuyên suốt chín khổ thơ năm chữ.",
      "quote": "Sóng mang hai cực trái ngược nhưng cùng hòa chung khát vọng vươn tới đại dương mênh mông.",
      "status": "active",
      "createdAt": "2026-08-28T12:00:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-s-2",
      "workId": "w-song",
      "type": "character",
      "label": "Cái tôi trữ tình 'Em'",
      "subtitle": "Thủy chung & Khát vọng",
      "x": 570,
      "y": 170,
      "excerptId": "ex-s-3",
      "roleText": "Tiếng nói chân thành của người phụ nữ hiện đại dám yêu và chung thủy trọn đời.",
      "traits": ["Nữ tính", "Sâu sắc", "Chân thành"],
      "artSignificance": "Khẳng định vẻ đẹp tâm hồn vừa truyền thống vừa hiện đại của phụ nữ Việt Nam.",
      "quote": "Dù hướng về phương Bắc hay phương Nam, trái tim vẫn giữ trọn một niềm tin chung thủy.",
      "status": "active",
      "createdAt": "2026-08-28T12:05:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    },
    {
      "id": "wn-s-3",
      "workId": "w-song",
      "type": "conflict",
      "label": "Giới hạn thời gian & Tuổi trẻ",
      "subtitle": "Ước nguyện hóa thân",
      "x": 390,
      "y": 330,
      "excerptId": "ex-s-4",
      "roleText": "Nỗi âu lo trước sự trôi chảy của đời người được hóa giải bằng khát vọng hòa nhập.",
      "traits": ["Triết lý", "Nhân văn", "Lạc quan"],
      "artSignificance": "Nâng tình yêu đôi lứa lên thành khát vọng vĩnh cửu hóa cái đẹp.",
      "quote": "Nhân vật trữ tình ước mong hóa thành trăm con sóng nhỏ vỗ mãi vào bờ cát tình yêu.",
      "status": "active",
      "createdAt": "2026-08-28T12:10:00.000Z",
      "updatedAt": "2026-10-05T09:00:00.000Z"
    }
  ],
  "outlines": [
    {
      "id": "ol-vcap-template",
      "workId": "w-vo-chong-a-phu",
      "title": "Khung dàn ý mẫu: Sức sống tiềm tàng của Mị trong đêm tình mùa xuân",
      "authorId": "u-teacher-1",
      "isTemplate": true,
      "intro": "Giới thiệu Tô Hoài, truyện ngắn Vợ chồng A Phủ (1952) và vị trí đoạn trích đêm tình mùa xuân ở Hồng Ngài — nơi sức sống tiềm tàng của Mị trỗi dậy mãnh liệt nhất.",
      "points": [
        {
          "id": "pt-1",
          "title": "Luận điểm 1: Cảnh ngộ tăm tối của Mị trước đêm xuân",
          "evidences": [
            "Món nợ truyền kiếp khiến Mị bị ép làm dâu gạt nợ, mất tự do.",
            "Chi tiết ngồi quay sợi gai bên tảng đá và căn buồng kín chỉ có lỗ vuông mờ sương."
          ]
        },
        {
          "id": "pt-2",
          "title": "Luận điểm 2: Các tác nhân đánh thức khát vọng sống trong Mị",
          "evidences": [
            "Không khí ngày Tết vùng cao rực rỡ sắc màu và tiếng trẻ nô đùa.",
            "Âm thanh tiếng sáo gọi bạn tha thiết cùng men rượu gợi ký ức thanh xuân."
          ]
        },
        {
          "id": "pt-3",
          "title": "Luận điểm 3: Hành động phản kháng và sự giằng xé trước cường quyền",
          "evidences": [
            "Mị xắn mỡ bỏ thêm vào đĩa đèn, chuẩn bị đi chơi thể hiện ý thức làm chủ.",
            "Dù bị A Sử trói đứng trong buồng tối, tâm hồn Mị vẫn dõi theo tiếng sáo tự do."
          ]
        }
      ],
      "artSection": "Bút pháp miêu tả diễn biến nội tâm tinh tế, kết hợp ngoại cảnh lễ hội với độc thoại nội tâm và nhịp điệu câu văn giàu chất thơ.",
      "conclusion": "Khẳng định giá trị nhân đạo sâu sắc của Tô Hoài: ngay trong hoàn cảnh bị đày đọa tàn nhẫn nhất, khát vọng sống và tự do của con người vẫn không thể bị dập tắt.",
      "status": "published",
      "createdAt": "2026-09-10T09:00:00.000Z",
      "updatedAt": "2026-11-20T10:00:00.000Z"
    },
    {
      "id": "ol-vn-template",
      "workId": "w-vo-nhat",
      "title": "Khung dàn ý mẫu: Tình người ấm áp qua nhân vật Bà cụ Tứ",
      "authorId": "u-teacher-1",
      "isTemplate": true,
      "intro": "Dẫn nhập bối cảnh nạn đói 1945 trong truyện ngắn Vợ nhặt của Kim Lân; nhấn mạnh nhân vật bà cụ Tứ là điểm sáng nhân đạo cảm động nhất.",
      "points": [
        {
          "id": "pt-vn-1",
          "title": "Luận điểm 1: Tâm trạng ngỡ ngàng và nỗi tủi phận của người mẹ nghèo",
          "evidences": [
            "Sự ngạc nhiên khi thấy người đàn bà lạ đứng ngay đầu giường con trai.",
            "Giọt nước mắt thương con nghèo khổ không lo nổi cưới xin trọn vẹn."
          ]
        },
        {
          "id": "pt-vn-2",
          "title": "Luận điểm 2: Lòng bao dung và sự vun vén cho hạnh phúc các con",
          "evidences": [
            "Lời khuyên nhủ chân thành, xua tan mặc cảm cho nàng dâu mới.",
            "Niềm vui giản dị khi dọn dẹp nhà cửa và nấu nồi chè cám sáng hôm sau."
          ]
        }
      ],
      "artSection": "Nghệ thuật khắc họa tâm lý qua cử chỉ, ánh mắt, tiếng thở dài và lời thoại mộc mạc đậm hồn quê Bắc Bộ.",
      "conclusion": "Bà cụ Tứ kết tinh vẻ đẹp mẫu tử và tinh thần lạc quan vượt lên bóng tối cái chết của người nông dân Việt Nam.",
      "status": "published",
      "createdAt": "2026-09-12T09:00:00.000Z",
      "updatedAt": "2026-11-18T11:00:00.000Z"
    },
    {
      "id": "ol-ctnx-template",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "title": "Khung dàn ý mẫu: Hai phát hiện của nghệ sĩ Phùng & mối quan hệ nghệ thuật – đời sống",
      "authorId": "u-teacher-2",
      "isTemplate": true,
      "intro": "Giới thiệu Nguyễn Minh Châu và truyện ngắn Chiếc thuyền ngoài xa (1983) với tình huống nhận thức đầy chiều sâu triết luận.",
      "points": [
        {
          "id": "pt-ctnx-1",
          "title": "Luận điểm 1: Phát hiện thứ nhất — Vẻ đẹp tuyệt bích của chiếc thuyền trong sương",
          "evidences": [
            "Khung cảnh buổi sớm hài hòa đường nét như bức tranh mực tàu cổ điển.",
            "Cảm xúc thăng hoa của Phùng khi ngỡ cái đẹp chính là đạo đức."
          ]
        },
        {
          "id": "pt-ctnx-2",
          "title": "Luận điểm 2: Phát hiện thứ hai — Bức tranh bạo lực gia đình khi thuyền cập bến",
          "evidences": [
            "Sự tương phản gay gắt giữa ngoại cảnh thơ mộng và đòn roi phũ phàng.",
            "Cuộc trò chuyện tại tòa án giúp Phùng hiểu thêm sự phức tạp của mưu sinh."
          ]
        }
      ],
      "artSection": "Kết cấu đối lập hai phát hiện, điểm nhìn tự sự giàu chiêm nghiệm và biểu tượng tấm ảnh lịch cuối truyện.",
      "conclusion": "Tác phẩm gửi gắm bài học nhìn nhận cuộc sống đa diện và yêu cầu người nghệ sĩ phải gắn bó với thân phận nhân dân.",
      "status": "published",
      "createdAt": "2026-09-15T09:30:00.000Z",
      "updatedAt": "2026-11-19T14:00:00.000Z"
    },
    {
      "id": "ol-cp-template",
      "workId": "w-chi-pheo",
      "title": "Khung dàn ý mẫu: Bi kịch bị cự tuyệt quyền làm người của Chí Phèo",
      "authorId": "u-teacher-2",
      "isTemplate": true,
      "intro": "Đặt vấn đề về giá trị hiện thực và nhân đạo mới mẻ của Nam Cao qua hình tượng Chí Phèo (1941).",
      "points": [
        {
          "id": "pt-cp-1",
          "title": "Luận điểm 1: Quá trình bị tha hóa từ thể xác đến nhân tính",
          "evidences": [
            "Xuất thân lương thiện bị đẩy vào nhà tù chỉ vì cơn ghen vô cớ của Bá Kiến.",
            "Tiếng chửi cô độc giữa làng Vũ Đại không một ai đáp lời."
          ]
        },
        {
          "id": "pt-cp-2",
          "title": "Luận điểm 2: Sự thức tỉnh ngắn ngủi và cái kết bi thảm",
          "evidences": [
            "Bát cháo hành Thị Nở đánh thức khao khát được làm hòa với mọi người.",
            "Định kiến của bà cô Thị Nở khép lại con đường hoàn lương, dẫn đến bi kịch tự sát."
          ]
        }
      ],
      "artSection": "Kết cấu đầu cuối tương ứng, nghệ thuật phân tích tâm lý sắc sảo và giọng điệu trần thuật đa thanh.",
      "conclusion": "Nam Cao không chỉ tố cáo xã hội tàn bạo mà còn cất lên tiếng kêu cứu khẩn thiết bảo vệ nhân phẩm con người.",
      "status": "published",
      "createdAt": "2026-09-18T10:00:00.000Z",
      "updatedAt": "2026-11-19T15:00:00.000Z"
    },
    {
      "id": "ol-student-1",
      "workId": "w-vo-chong-a-phu",
      "title": "Dàn ý của Minh Anh: Phân tích bước ngoặt cắt dây cứu A Phủ",
      "authorId": "u-student-1",
      "isTemplate": false,
      "intro": "Giới thiệu hoàn cảnh đêm đông giá rét ở Hồng Ngài và hành động bất ngờ nhưng tất yếu khi Mị cắt dây cởi trói cho A Phủ.",
      "points": [
        {
          "id": "pt-stu-1",
          "title": "Luận điểm 1: Trạng thái tê liệt ban đầu của Mị bên bếp lửa",
          "evidences": [
            "Những đêm đầu nhìn thấy A Phủ bị trói, Mị vẫn thản nhiên hơ tay sưởi lửa.",
            "Sự chai sạn đó chứng tỏ nỗi sợ thần quyền đã ăn sâu vào tiềm thức."
          ]
        },
        {
          "id": "pt-stu-2",
          "title": "Luận điểm 2: Giọt nước mắt đồng cảm chuyển hóa thành hành động",
          "evidences": [
            "Khi thấy dòng nước mắt của A Phủ, Mị nhớ lại cảnh mình từng bị trói năm xưa.",
            "Tình thương người lấn át nỗi sợ hãi cái chết, thôi thúc Mị cắt dây và bỏ trốn cùng A Phủ."
          ]
        }
      ],
      "artSection": "Tô Hoài miêu tả nhịp tâm lý tăng tiến rất chặt chẽ từ vô cảm đến đồng cảm và bùng nổ hành động.",
      "conclusion": "Hành động cắt dây mở ra trang đời mới, khẳng định quy luật: có áp bức ắt có đấu tranh tự giải phóng.",
      "status": "draft",
      "createdAt": "2026-11-28T19:00:00.000Z",
      "updatedAt": "2026-12-01T16:40:00.000Z"
    },
    {
      "id": "ol-student-2",
      "workId": "w-tay-tien",
      "title": "Dàn ý của Hoàng Nam: Vẻ đẹp bi tráng trong đoạn 3 bài thơ Tây Tiến",
      "authorId": "u-student-2",
      "isTemplate": false,
      "intro": "Giới thiệu Quang Dũng, bài thơ Tây Tiến và bức tượng đài bất tử về người lính ở khổ thơ thứ ba.",
      "points": [
        {
          "id": "pt-stu-21",
          "title": "Luận điểm 1: Ngoại hình khắc khổ nhưng khí phách hiên ngang",
          "evidences": [
            "Cơn sốt rét rừng làm rụng tóc, da xanh nhưng dáng đứng vẫn oai hùng.",
            "Đôi mắt hướng về Hà Nội giữ trọn nét hào hoa tuổi trẻ."
          ]
        },
        {
          "id": "pt-stu-22",
          "title": "Luận điểm 2: Sự hy sinh thanh thản mang âm hưởng sử thi",
          "evidences": [
            "Cách dùng từ Hán Việt trang trọng làm giảm nét bi thương, tôn vinh lý tưởng.",
            "Dòng sông Mã gầm vang như bản tráng ca tiễn người chiến sĩ."
          ]
        }
      ],
      "artSection": "Bút pháp lãng mạn hòa quyện cảm hứng bi tráng, ngôn từ cô đọng và giàu nhạc tính.",
      "conclusion": "Đoạn thơ khắc ghi vẻ đẹp bất diệt của thế hệ thanh niên trong kháng chiến chống Pháp.",
      "status": "published",
      "createdAt": "2026-11-29T20:00:00.000Z",
      "updatedAt": "2026-12-02T10:30:00.000Z"
    }
  ],
  "writingTasks": [
    {
      "id": "wt-1",
      "title": "Phân tích diễn biến tâm lý nhân vật Mị trong đêm tình mùa xuân",
      "workId": "w-vo-chong-a-phu",
      "outlineId": "ol-vcap-template",
      "teacherId": "u-teacher-1",
      "className": "12A1",
      "prompt": "Hãy viết bài văn nghị luận (khoảng 600–900 chữ) phân tích sự trỗi dậy của sức sống tiềm tàng trong nhân vật Mị ở đêm tình mùa xuân Hồng Ngài, từ đó nhận xét giá trị nhân đạo mới mẻ của nhà văn Tô Hoài.",
      "minWords": 350,
      "dueDate": "2026-12-20T23:59:00.000Z",
      "rubric": [
        { "key": "content", "label": "Nội dung & Luận điểm", "max": 4 },
        { "key": "structure", "label": "Kết cấu & Mạch lạc", "max": 3 },
        { "key": "expression", "label": "Diễn đạt & Dùng từ", "max": 2 },
        { "key": "creativity", "label": "Sáng tạo & Liên hệ", "max": 1 }
      ],
      "status": "published",
      "createdAt": "2026-11-15T08:00:00.000Z",
      "updatedAt": "2026-11-30T09:00:00.000Z"
    },
    {
      "id": "wt-2",
      "title": "Cảm nhận vẻ đẹp tình người qua nhân vật Bà cụ Tứ (Vợ nhặt)",
      "workId": "w-vo-nhat",
      "outlineId": "ol-vn-template",
      "teacherId": "u-teacher-1",
      "className": "12A1",
      "prompt": "Phân tích diễn biến tâm trạng của nhân vật Bà cụ Tứ từ lúc thấy nàng dâu mới cho đến bữa cơm ngày đói sáng hôm sau. Làm rõ tư tưởng nhân đạo của Kim Lân.",
      "minWords": 300,
      "dueDate": "2026-12-15T23:59:00.000Z",
      "rubric": [
        { "key": "content", "label": "Nội dung & Luận điểm", "max": 4 },
        { "key": "structure", "label": "Kết cấu & Mạch lạc", "max": 3 },
        { "key": "expression", "label": "Diễn đạt & Dùng từ", "max": 2 },
        { "key": "creativity", "label": "Sáng tạo & Liên hệ", "max": 1 }
      ],
      "status": "published",
      "createdAt": "2026-11-18T08:30:00.000Z",
      "updatedAt": "2026-11-29T10:00:00.000Z"
    },
    {
      "id": "wt-3",
      "title": "Nghịch lý nghệ thuật và đời sống trong Chiếc thuyền ngoài xa",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "outlineId": "ol-ctnx-template",
      "teacherId": "u-teacher-2",
      "className": "12A1",
      "prompt": "Phân tích hai phát hiện của nghệ sĩ nhiếp ảnh Phùng trên bãi biển, qua đó rút ra thông điệp về cách nhìn nhận con người và nghệ thuật của Nguyễn Minh Châu.",
      "minWords": 350,
      "dueDate": "2026-12-25T23:59:00.000Z",
      "rubric": [
        { "key": "content", "label": "Nội dung & Luận điểm", "max": 4 },
        { "key": "structure", "label": "Kết cấu & Mạch lạc", "max": 3 },
        { "key": "expression", "label": "Diễn đạt & Dùng từ", "max": 2 },
        { "key": "creativity", "label": "Sáng tạo & Liên hệ", "max": 1 }
      ],
      "status": "published",
      "createdAt": "2026-11-20T09:00:00.000Z",
      "updatedAt": "2026-12-01T11:00:00.000Z"
    },
    {
      "id": "wt-4",
      "title": "Bi kịch bị cự tuyệt quyền làm người của nhân vật Chí Phèo",
      "workId": "w-chi-pheo",
      "outlineId": "ol-cp-template",
      "teacherId": "u-teacher-2",
      "className": "12A2",
      "prompt": "Phân tích quá trình thức tỉnh nhân tính sau bát cháo hành Thị Nở và bi kịch cuối đời của Chí Phèo.",
      "minWords": 300,
      "dueDate": "2026-12-05T23:59:00.000Z",
      "rubric": [
        { "key": "content", "label": "Nội dung & Luận điểm", "max": 4 },
        { "key": "structure", "label": "Kết cấu & Mạch lạc", "max": 3 },
        { "key": "expression", "label": "Diễn đạt & Dùng từ", "max": 2 },
        { "key": "creativity", "label": "Sáng tạo & Liên hệ", "max": 1 }
      ],
      "status": "published",
      "createdAt": "2026-11-10T08:00:00.000Z",
      "updatedAt": "2026-11-28T08:00:00.000Z"
    },
    {
      "id": "wt-5",
      "title": "Vẻ đẹp hào hoa, bi tráng của người lính Tây Tiến",
      "workId": "w-tay-tien",
      "outlineId": "",
      "teacherId": "u-teacher-1",
      "className": "12A1",
      "prompt": "Phân tích bức chân dung người chiến sĩ Tây Tiến trong khổ thơ thứ ba bài thơ Tây Tiến của Quang Dũng.",
      "minWords": 300,
      "dueDate": "2026-12-30T23:59:00.000Z",
      "rubric": [
        { "key": "content", "label": "Nội dung & Luận điểm", "max": 4 },
        { "key": "structure", "label": "Kết cấu & Mạch lạc", "max": 3 },
        { "key": "expression", "label": "Diễn đạt & Dùng từ", "max": 2 },
        { "key": "creativity", "label": "Sáng tạo & Liên hệ", "max": 1 }
      ],
      "status": "published",
      "createdAt": "2026-11-25T10:00:00.000Z",
      "updatedAt": "2026-12-02T09:00:00.000Z"
    },
    {
      "id": "wt-6",
      "title": "Đề dự kiến: Hình tượng Sóng và khát vọng tình yêu của Xuân Quỳnh",
      "workId": "w-song",
      "outlineId": "",
      "teacherId": "u-teacher-1",
      "className": "12A1",
      "prompt": "Phân tích sự hòa quyện giữa hình tượng sóng và nhân vật trữ tình trong bài thơ Sóng.",
      "minWords": 300,
      "dueDate": "2027-01-10T23:59:00.000Z",
      "rubric": [
        { "key": "content", "label": "Nội dung & Luận điểm", "max": 4 },
        { "key": "structure", "label": "Kết cấu & Mạch lạc", "max": 3 },
        { "key": "expression", "label": "Diễn đạt & Dùng từ", "max": 2 },
        { "key": "creativity", "label": "Sáng tạo & Liên hệ", "max": 1 }
      ],
      "status": "cancelled",
      "createdAt": "2026-11-26T10:00:00.000Z",
      "updatedAt": "2026-12-01T10:00:00.000Z"
    }
  ],
  "essaySubmissions": [
    {
      "id": "es-1",
      "taskId": "wt-1",
      "studentId": "u-student-1",
      "outlineId": "ol-student-1",
      "content": "Trong văn xuôi hiện đại Việt Nam, Tô Hoài luôn thể hiện khả năng thấu hiểu sâu sắc thân phận con người miền núi Tây Bắc qua truyện ngắn Vợ chồng A Phủ. Đêm tình mùa xuân tại Hồng Ngài là trang viết đặc sắc nhất khắc họa sức sống tiềm tàng của nhân vật Mị.\n\nTrước khi bước vào đêm xuân, Mị sống trong cảnh ngộ tăm tối vì món nợ truyền kiếp của cha mẹ. Cô gái Mèo từng yêu đời, tài hoa nay thu mình lầm lũi như con rùa nuôi trong căn buồng chỉ có một ô cửa mờ sương. Sự giam cầm của cường quyền và nỗi sợ thần quyền tưởng như đã dập tắt hoàn toàn ý thức phản kháng nơi cô.\n\nThế nhưng, khi mùa xuân gõ cửa bản làng với sắc váy hoa phơi trên mỏm đá, tiếng trẻ nô đùa và đặc biệt là âm thanh tiếng sáo gọi bạn tha thiết, tâm hồn Mị bỗng bừng tỉnh. Men rượu ngày Tết hòa cùng âm thanh quen thuộc khiến Mị nhớ lại mình còn trẻ, muốn được bước ra khỏi căn buồng tối để sống đúng với tuổi xuân. Đỉnh điểm là hành động xắn mỡ bỏ thêm vào đĩa đèn để thắp sáng không gian đời mình.\n\nDù sau đó A Sử trói đứng Mị vào cột nhà một cách tàn bạo, thể xác bị giam hãm nhưng tâm hồn cô vẫn bay theo tiếng sáo tự do. Điều đó chứng minh sức sống bền bỉ luôn ẩn tàng trong con người, chỉ chờ cơ hội để bùng lên ở đêm đông cứu A Phủ.\n\nTóm lại, bằng nghệ thuật phân tích tâm lý tinh tế và ngôn ngữ đậm chất Tây Bắc, Tô Hoài đã khẳng định giá trị nhân đạo sâu sắc: không thế lực tàn bạo nào có thể tiêu diệt hoàn toàn khát vọng hạnh phúc của con người.",
      "wordCount": 318,
      "submittedAt": "2026-12-01T14:20:00.000Z",
      "rubricScores": {
        "content": 3.5,
        "structure": 2.75,
        "expression": 1.75,
        "creativity": 0.75
      },
      "totalScore": 8.75,
      "quickTags": ["Bám sát trọng tâm", "Bố cục mạch lạc", "Diễn đạt giàu cảm xúc"],
      "teacherFeedback": "Bài viết phân tích rõ bước chuyển tâm lý từ tê liệt sang thức tỉnh. Em có thể mở rộng thêm bình luận về ý nghĩa chi tiết giọt nước mắt ở đoạn kết để đạt điểm tối đa phần sáng tạo.",
      "status": "graded",
      "createdAt": "2026-11-30T10:00:00.000Z",
      "updatedAt": "2026-12-02T09:15:00.000Z"
    },
    {
      "id": "es-2",
      "taskId": "wt-2",
      "studentId": "u-student-1",
      "outlineId": "ol-vn-template",
      "content": "Nạn đói năm 1945 trong truyện ngắn Vợ nhặt của Kim Lân là bức tranh đầy ám ảnh về cái chết và sự bấp bênh của kiếp người. Giữa bối cảnh khắc nghiệt ấy, nhân vật Bà cụ Tứ hiện lên như ngọn lửa ấm áp nâng đỡ mái nhà nhỏ của anh Tràng.\n\nBan đầu, khi bước vào nhà thấy người đàn bà lạ đứng ngay đầu giường con trai, bà lão không khỏi sững sờ và tủi phận. Bà thương con trai nghèo khổ đến mức phải nhặt vợ giữa lúc đói khát, không thể có nổi một lễ cưới đàng hoàng như bao gia đình khác.\n\nTuy nhiên, tình mẫu tử và tấm lòng nhân hậu nhanh chóng giúp bà vượt qua nỗi lo âu cơm áo. Bà hiểu người phụ nữ kia phải bước qua biết bao tủi hờn mới theo con trai mình về làm vợ. Vì thế, bà nhẹ nhàng động viên hai con hòa thuận, gieo vào lòng chúng niềm tin rằng rồi cuộc đời sẽ khấm khá hơn.\n\nSáng hôm sau, hình ảnh bà mẹ già tất bật dọn dẹp sân vườn cùng con dâu và nén tiếng thở dài khi dọn nồi chè cám đã khắc sâu vẻ đẹp bao dung, giàu đức hy sinh. Qua đó, Kim Lân gửi gắm niềm tin vào phẩm chất cao đẹp của người lao động Việt Nam ngay trong tận cùng khốn khó.",
      "wordCount": 236,
      "submittedAt": "2026-12-03T18:10:00.000Z",
      "rubricScores": null,
      "totalScore": null,
      "quickTags": [],
      "teacherFeedback": "",
      "status": "submitted",
      "createdAt": "2026-12-02T15:00:00.000Z",
      "updatedAt": "2026-12-03T18:10:00.000Z"
    },
    {
      "id": "es-3",
      "taskId": "wt-1",
      "studentId": "u-student-2",
      "outlineId": "ol-vcap-template",
      "content": "Trong truyện ngắn Vợ chồng A Phủ, Tô Hoài miêu tả đêm tình mùa xuân rất sinh động. Ban đầu Mị chỉ ngồi lầm lũi trong nhà thống lý Pá Tra vì món nợ của gia đình. Khi nghe thấy tiếng sáo gọi bạn và uống rượu ngày Tết, Mị nhớ lại tuổi trẻ rồi muốn đi chơi nhưng bị A Sử trói lại.\n\nĐoạn trích cho thấy Mị vẫn còn khát vọng sống mặc dù bị đối xử bất công. Tác giả sử dụng ngôn ngữ tự nhiên để miêu tả phong tục miền núi Tây Bắc.",
      "wordCount": 95,
      "submittedAt": "2026-12-02T21:00:00.000Z",
      "rubricScores": {
        "content": 2.0,
        "structure": 1.5,
        "expression": 1.25,
        "creativity": 0.25
      },
      "totalScore": 5.0,
      "quickTags": ["Cần bổ sung dẫn chứng", "Bài viết còn ngắn"],
      "teacherFeedback": "Bài làm mới dừng ở mức tóm tắt cốt truyện và chưa đạt số từ tối thiểu. Em hãy dựa lại vào khung dàn ý để phân tích kỹ các tác nhân đánh thức Mị và ý nghĩa nghệ thuật rồi nộp lại.",
      "status": "revision_requested",
      "createdAt": "2026-12-02T19:00:00.000Z",
      "updatedAt": "2026-12-03T10:30:00.000Z"
    },
    {
      "id": "es-4",
      "taskId": "wt-3",
      "studentId": "u-student-1",
      "outlineId": "ol-ctnx-template",
      "content": "Mở đầu bài viết dự thảo về hai phát hiện của nghệ sĩ Phùng trong Chiếc thuyền ngoài xa. Phát hiện thứ nhất mang đến khoảnh khắc rung động thẩm mỹ trước khung cảnh chiếc thuyền ngoài khơi mờ sương hồng ban mai...",
      "wordCount": 39,
      "submittedAt": null,
      "rubricScores": null,
      "totalScore": null,
      "quickTags": [],
      "teacherFeedback": "",
      "status": "draft",
      "createdAt": "2026-12-04T09:00:00.000Z",
      "updatedAt": "2026-12-05T20:15:00.000Z"
    },
    {
      "id": "es-5",
      "taskId": "wt-4",
      "studentId": "u-student-2",
      "outlineId": "ol-cp-template",
      "content": "Chí Phèo là tác phẩm xuất sắc của Nam Cao viết về bi kịch người nông dân trước năm 1945. Sau khi ra tù với nhân dạng biến đổi, Chí tưởng như chỉ còn là con quỷ dữ của làng Vũ Đại. Bát cháo hành của Thị Nở đã đánh thức phần lương thiện còn sót lại, khiến Chí muốn làm hòa với mọi người. Thế nhưng định kiến khắt khe của bà cô Thị Nở đã dập tắt tia hy vọng đó, buộc Chí phải tìm đến nhà Bá Kiến đòi quyền làm người lương thiện rồi tự kết liễu đời mình.",
      "wordCount": 103,
      "submittedAt": "2026-12-06T09:15:00.000Z",
      "rubricScores": null,
      "totalScore": null,
      "quickTags": ["Nộp sau hạn"],
      "teacherFeedback": "",
      "status": "late",
      "createdAt": "2026-12-06T08:40:00.000Z",
      "updatedAt": "2026-12-06T09:15:00.000Z"
    },
    {
      "id": "es-6",
      "taskId": "wt-5",
      "studentId": "u-student-2",
      "outlineId": "ol-student-2",
      "content": "Khổ thơ thứ ba trong bài Tây Tiến khắc họa thành công chân dung người lính cách mạng mang vẻ đẹp vừa hào hoa vừa bi tráng. Dù phải đối mặt với sốt rét rừng khắc nghiệt làm biến đổi diện mạo, tâm hồn các anh vẫn rực sáng lý tưởng chiến đấu và giữ nguyên nét lãng mạn hướng về thủ đô. Đặc biệt, cách sử dụng từ Hán Việt trang trọng cùng hình ảnh dòng sông Mã gầm vang đã nâng tầm cái chết của người chiến sĩ thành tượng đài bất tử.",
      "wordCount": 94,
      "submittedAt": "2026-12-04T16:30:00.000Z",
      "rubricScores": {
        "content": 3.0,
        "structure": 2.25,
        "expression": 1.5,
        "creativity": 0.5
      },
      "totalScore": 7.25,
      "quickTags": ["Đúng trọng tâm", "Cần triển khai sâu hơn"],
      "teacherFeedback": "Ý chính đúng hướng và nắm được tinh thần bi tráng. Em cần mở rộng phân tích giá trị của từng nhóm từ ngữ và nghệ thuật đối lập để bài viết giàu sức thuyết phục hơn.",
      "status": "graded",
      "createdAt": "2026-12-04T15:00:00.000Z",
      "updatedAt": "2026-12-05T11:20:00.000Z"
    }
  ],
  "quizResults": [
    {
      "id": "qr-1",
      "studentId": "u-student-1",
      "workId": "w-vo-chong-a-phu",
      "score": 8.5,
      "correctCount": 5,
      "totalQuestions": 6,
      "durationSeconds": 245,
      "breakdown": { "plot": 100, "character": 100, "art": 50, "theme": 100 },
      "wrongQuestionIds": ["qq-3"],
      "status": "completed",
      "createdAt": "2026-11-28T16:00:00.000Z",
      "updatedAt": "2026-11-28T16:00:00.000Z"
    },
    {
      "id": "qr-2",
      "studentId": "u-student-1",
      "workId": "w-vo-nhat",
      "score": 10,
      "correctCount": 4,
      "totalQuestions": 4,
      "durationSeconds": 180,
      "breakdown": { "plot": 100, "character": 100, "art": 100, "theme": 100 },
      "wrongQuestionIds": [],
      "status": "completed",
      "createdAt": "2026-11-30T19:30:00.000Z",
      "updatedAt": "2026-11-30T19:30:00.000Z"
    },
    {
      "id": "qr-3",
      "studentId": "u-student-1",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "score": 7.5,
      "correctCount": 3,
      "totalQuestions": 4,
      "durationSeconds": 210,
      "breakdown": { "plot": 100, "character": 100, "art": 0, "theme": 100 },
      "wrongQuestionIds": ["qq-7"],
      "status": "completed",
      "createdAt": "2026-12-02T20:00:00.000Z",
      "updatedAt": "2026-12-02T20:00:00.000Z"
    },
    {
      "id": "qr-4",
      "studentId": "u-student-2",
      "workId": "w-vo-chong-a-phu",
      "score": 6.7,
      "correctCount": 4,
      "totalQuestions": 6,
      "durationSeconds": 310,
      "breakdown": { "plot": 100, "character": 50, "art": 50, "theme": 100 },
      "wrongQuestionIds": ["qq-2", "qq-3"],
      "status": "completed",
      "createdAt": "2026-12-01T15:15:00.000Z",
      "updatedAt": "2026-12-01T15:15:00.000Z"
    },
    {
      "id": "qr-5",
      "studentId": "u-student-2",
      "workId": "w-chi-pheo",
      "score": 8.0,
      "correctCount": 4,
      "totalQuestions": 5,
      "durationSeconds": 260,
      "breakdown": { "plot": 100, "character": 100, "art": 50, "theme": 100 },
      "wrongQuestionIds": ["qq-9"],
      "status": "completed",
      "createdAt": "2026-12-03T14:10:00.000Z",
      "updatedAt": "2026-12-03T14:10:00.000Z"
    },
    {
      "id": "qr-6",
      "studentId": "u-student-1",
      "workId": "w-tay-tien",
      "score": 9.0,
      "correctCount": 9,
      "totalQuestions": 10,
      "durationSeconds": 400,
      "breakdown": { "plot": 100, "character": 100, "art": 80, "theme": 100 },
      "wrongQuestionIds": ["qq-11"],
      "status": "completed",
      "createdAt": "2026-12-05T17:25:00.000Z",
      "updatedAt": "2026-12-05T17:25:00.000Z"
    }
  ],
  "quizQuestions": [
    {
      "id": "qq-1",
      "workId": "w-vo-chong-a-phu",
      "category": "plot",
      "question": "Nguyên nhân trực tiếp khiến Mị bị bắt về làm dâu nhà thống lý Pá Tra là gì?",
      "options": [
        "Vì món nợ cưới xin của cha mẹ Mị từ nhiều năm trước chưa trả hết",
        "Vì Mị tự nguyện đi theo A Sử để thoát khỏi cảnh nghèo đói",
        "Vì Mị phạm luật bản nên bị bắt đi lao dịch",
        "Vì gia đình Mị muốn kết thông gia với nhà quan"
      ],
      "correctIndex": 0,
      "explanation": "Món nợ truyền kiếp được thống lý tính lãi mãi không dứt là công cụ bóc lột hợp pháp hóa việc biến Mị thành con dâu gạt nợ suốt đời.",
      "quote": "Phân đoạn 2: Món nợ truyền kiếp và căn buồng giam cầm tuổi trẻ.",
      "status": "active",
      "createdAt": "2026-09-01T08:00:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-2",
      "workId": "w-vo-chong-a-phu",
      "category": "character",
      "question": "Chi tiết nào đánh dấu bước chuyển từ vô cảm sang đồng cảm và hành động ở Mị trong đêm đông?",
      "options": [
        "Mị nghe thấy tiếng trống gọi họp bản ngoài sân",
        "Mị nhìn thấy giọt nước mắt lăn trên má A Phủ đang bị trói",
        "Mị nhận được lệnh của thống lý phải cởi trói cho người ở",
        "Mị tìm thấy chiếc sáo cũ giấu trong góc buồng"
      ],
      "correctIndex": 1,
      "explanation": "Giọt nước mắt của người đàn ông khỏe mạnh gợi cho Mị ký ức từng bị trói năm trước, từ thương mình chuyển hóa thành thương người và quyết định cắt dây.",
      "quote": "Phân đoạn 4: Giọt nước mắt bên bếp lửa đánh thức dũng khí giải cứu.",
      "status": "active",
      "createdAt": "2026-09-01T08:05:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-3",
      "workId": "w-vo-chong-a-phu",
      "category": "art",
      "question": "Hình tượng tiếng sáo trong đêm tình mùa xuân giữ vai trò nghệ thuật nổi bật nào?",
      "options": [
        "Chỉ nhằm miêu tả không khí lễ hội Tây Bắc đơn thuần",
        "Làm chất xúc tác đánh thức ký ức thanh xuân và khát vọng tự do trong nội tâm Mị",
        "Báo hiệu sự xuất hiện của đoàn cán bộ cách mạng",
        "Tạo sự tương phản hài hước giữa các nhân vật phụ"
      ],
      "correctIndex": 1,
      "explanation": "Tiếng sáo được Tô Hoài lặp lại theo nhiều cung bậc từ ngoài không gian vọng vào tâm thức, trở thành biểu tượng cho tiếng gọi tự do.",
      "quote": "Node Nghệ thuật: Tiếng sáo đêm xuân — biểu tượng khát vọng sống.",
      "status": "active",
      "createdAt": "2026-09-01T08:10:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-4",
      "workId": "w-vo-nhat",
      "category": "theme",
      "question": "Hình ảnh nồi chè cám trong bữa cơm đón dâu ngày đói mang ý nghĩa gì?",
      "options": [
        "Thể hiện sự sung túc bất ngờ của gia đình anh Tràng",
        "Tô đậm vị đắng chát của hiện thực nạn đói nhưng vẫn sáng lên tinh thần đùm bọc",
        "Phản ánh sự thờ ơ của người mẹ đối với nàng dâu mới",
        "Cho thấy các nhân vật đã đầu hàng hoàn toàn trước số phận"
      ],
      "correctIndex": 1,
      "explanation": "Nồi chè cám là chi tiết hiện thực tàn khốc nhưng cách bà cụ Tứ giới thiệu vui vẻ lại cho thấy nỗ lực giữ gìn phẩm giá và hy vọng.",
      "quote": "Phân đoạn 4: Bữa cơm chè cám và niềm tin ngày mai.",
      "status": "active",
      "createdAt": "2026-09-02T08:00:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-5",
      "workId": "w-vo-nhat",
      "category": "character",
      "question": "Tâm trạng của Bà cụ Tứ khi biết con trai nhặt được vợ diễn biến theo trình tự nào?",
      "options": [
        "Giận dữ từ chối ngay từ đầu rồi bỏ đi",
        "Ngạc nhiên, xót xa tủi phận rồi mở lòng bao dung và vun đắp hy vọng",
        "Hoàn toàn dửng dưng không bày tỏ cảm xúc",
        "Chỉ quan tâm đến lợi ích vật chất từ người con dâu"
      ],
      "correctIndex": 1,
      "explanation": "Tình thương con sâu sắc giúp bà mẹ già vượt qua nỗi lo cái đói để che chở cho hai số phận khốn cùng.",
      "quote": "Phân đoạn 3: Người mẹ mở lòng đón nhận và khích lệ các con.",
      "status": "active",
      "createdAt": "2026-09-02T08:05:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-6",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "category": "plot",
      "question": "Hai phát hiện của nghệ sĩ Phùng trên bãi biển mang tính chất gì?",
      "options": [
        "Củng cố thêm cái nhìn lãng mạn ban đầu về cuộc sống ngư dân",
        "Đối lập gay gắt giữa vẻ đẹp nghệ thuật từ xa và sự thật nghiệt ngã đời thường",
        "Chứng minh nhiếp ảnh không thể ghi lại hình ảnh thiên nhiên",
        "Khẳng định người dân làng chài không cần đến pháp luật"
      ],
      "correctIndex": 1,
      "explanation": "Sự tương phản giữa hai phát hiện là kết cấu trung tâm buộc Phùng và người đọc nhìn nhận cuộc đời một cách đa diện.",
      "quote": "Phân đoạn 1 & 2: Khoảng cách giữa khung hình sớm mai và cảnh bạo lực khi cập bến.",
      "status": "active",
      "createdAt": "2026-09-03T08:00:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-7",
      "workId": "w-chiec-thuyen-ngoai-xa",
      "category": "art",
      "question": "Chi tiết tấm ảnh lịch đen trắng ở cuối truyện nhưng Phùng vẫn thấy sắc hồng sương mai và bóng dáng người phụ nữ hàm ý điều gì?",
      "options": [
        "Trí nhớ của người nghệ sĩ bị nhầm lẫn theo thời gian",
        "Nghệ thuật chân chính luôn gắn chặt với nỗi trăn trở về số phận con người",
        "Bức ảnh đã được in màu sai quy cách kỹ thuật",
        "Phùng quyết định từ bỏ nghề nhiếp ảnh để đi làm chánh án"
      ],
      "correctIndex": 1,
      "explanation": "Cái đẹp nghệ thuật không thể tách rời trách nhiệm đạo đức và sự thấu cảm với đời sống nhọc nhằn của nhân dân.",
      "quote": "Phân đoạn 4: Dư âm tấm ảnh lịch cuối năm.",
      "status": "active",
      "createdAt": "2026-09-03T08:05:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-8",
      "workId": "w-chi-pheo",
      "category": "theme",
      "question": "Bi kịch đau đớn nhất của nhân vật Chí Phèo ở phần cuối tác phẩm là gì?",
      "options": [
        "Bị mất toàn bộ tài sản tích cóp trong nhiều năm",
        "Khát khao hoàn lương nhưng bị xã hội cự tuyệt quyền làm người lương thiện",
        "Không tìm được đường rời khỏi làng Vũ Đại",
        "Bị Bá Kiến cắt giảm tiền công làm thuê"
      ],
      "correctIndex": 1,
      "explanation": "Nam Cao phát hiện bi kịch tinh thần sâu sắc: nỗi đau bị tước đoạt tư cách con người còn lớn hơn nỗi đói nghèo vật chất.",
      "quote": "Phân đoạn 4: Câu hỏi nhức nhối trước ngưỡng cửa hoàn lương bị đóng sập.",
      "status": "active",
      "createdAt": "2026-09-04T08:00:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-9",
      "workId": "w-chi-pheo",
      "category": "art",
      "question": "Ý nghĩa nổi bật của kết cấu mở đầu bằng tiếng chửi cô độc trong truyện ngắn Chí Phèo là gì?",
      "options": [
        "Tạo ấn tượng hài hước giúp câu chuyện nhẹ nhàng hơn",
        "Phơi bày ngay sự đứt gãy giao tiếp và nỗi cô đơn tột cùng của nhân vật bị tha hóa",
        "Giới thiệu phong tục sinh hoạt buổi chiều ở nông thôn",
        "Cho thấy Chí Phèo là nhân vật phản diện hoàn toàn vô cảm"
      ],
      "correctIndex": 1,
      "explanation": "Mặt ngoài là tiếng chửi gây sự nhưng bên trong là khát vọng giao tiếp với cộng đồng bị từ chối.",
      "quote": "Phân đoạn 1: Tiếng chửi giữa làng không một tiếng đáp trả.",
      "status": "active",
      "createdAt": "2026-09-04T08:05:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-10",
      "workId": "w-tay-tien",
      "category": "character",
      "question": "Đặc điểm thẩm mỹ nổi bật nhất khi Quang Dũng xây dựng chân dung người lính Tây Tiến ở đoạn 3 là gì?",
      "options": [
        "Miêu tả thuần túy nỗi sợ hãi trước cái chết nơi rừng thiêng",
        "Kết hợp hài hòa giữa vẻ đẹp hào hoa lãng mạn và tinh thần bi tráng, bất tử",
        "Chỉ tập trung kể lại chiến công bằng số liệu thống kê",
        "Tách rời hoàn toàn người lính khỏi không gian núi rừng"
      ],
      "correctIndex": 1,
      "explanation": "Thơ Quang Dũng không né tránh gian khổ hy sinh nhưng nâng sự mất mát lên tầm vóc sử thi trang nghiêm.",
      "quote": "Đoạn 3: Chân dung bi tráng gắn liền âm hưởng sông Mã.",
      "status": "active",
      "createdAt": "2026-09-05T08:00:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-11",
      "workId": "w-tay-tien",
      "category": "art",
      "question": "Trong đoạn thơ đầu bài Tây Tiến, Quang Dũng sử dụng thủ pháp phối thanh nào để tái hiện địa hình đèo dốc miền Tây?",
      "options": [
        "Chỉ dùng toàn thanh bằng để tạo cảm giác êm ái",
        "Kết hợp các thanh trắc gân guốc ở thế đi lên rồi buông nhẹ bằng thanh bằng ở cuối đoạn",
        "Lặp lại một từ duy nhất suốt bốn dòng thơ",
        "Sử dụng thể thơ lục bát truyền thống"
      ],
      "correctIndex": 1,
      "explanation": "Sự đối lập thanh điệu tạo nhịp lên xuống đột ngột như con đường hành quân cheo leo trước khi mở ra thung lũng bình yên.",
      "quote": "Đoạn 1: Bút pháp tạo hình giàu nhạc tính trong ký ức hành quân.",
      "status": "active",
      "createdAt": "2026-09-05T08:05:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "qq-12",
      "workId": "w-song",
      "category": "theme",
      "question": "Hình tượng cặp đôi 'sóng' và 'em' trong bài thơ Sóng của Xuân Quỳnh thể hiện quan niệm tình yêu như thế nào?",
      "options": [
        "Tình yêu cam chịu, thụ động chờ đợi số phận an bài",
        "Tình yêu vừa đằm thắm, thủy chung vừa chủ động vượt qua giới hạn hướng tới vĩnh cửu",
        "Tình yêu chỉ gắn với cảm xúc buồn bã, chia ly",
        "Tình yêu tách biệt hoàn toàn với sự chảy trôi của thời gian"
      ],
      "correctIndex": 1,
      "explanation": "Xuân Quỳnh gửi gắm tiếng nói hiện đại của người phụ nữ: biết tự đấu tranh tìm hạnh phúc và khát khao hóa thân vào tình yêu vĩnh hằng.",
      "quote": "Khổ 1–2 & Khổ 8–9: Từ hành trình vươn ra bể lớn đến ước nguyện hóa thành trăm con sóng nhỏ.",
      "status": "active",
      "createdAt": "2026-09-06T08:00:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    }
  ],
  "notifications": [
    {
      "id": "nt-1",
      "userId": "u-student-1",
      "type": "grade",
      "title": "Bài viết 'Đêm tình mùa xuân' đã được chấm điểm",
      "message": "Cô Trần Lan Anh đã chấm 8.75/10 điểm và gửi nhận xét chi tiết theo Rubric 4 tiêu chí.",
      "link": "student-writing.html",
      "read": false,
      "status": "active",
      "createdAt": "2026-12-02T09:16:00.000Z",
      "updatedAt": "2026-12-02T09:16:00.000Z"
    },
    {
      "id": "nt-2",
      "userId": "u-student-1",
      "type": "assignment",
      "title": "Đề bài mới: Vẻ đẹp hào hoa, bi tráng trong Tây Tiến",
      "message": "Hạn nộp bài vào 30/12/2026. Em có thể xem trước bản đồ tác phẩm trước khi lập dàn ý.",
      "link": "student-writing.html",
      "read": false,
      "status": "active",
      "createdAt": "2026-12-02T09:05:00.000Z",
      "updatedAt": "2026-12-02T09:05:00.000Z"
    },
    {
      "id": "nt-3",
      "userId": "u-student-1",
      "type": "system",
      "title": "Cập nhật ngân hàng câu hỏi Quiz ôn tập Học kỳ I",
      "message": "Đã bổ sung thêm câu hỏi phân tích nghệ thuật cho chuyên đề Vợ chồng A Phủ và Tây Tiến.",
      "link": "student-quiz.html",
      "read": true,
      "status": "active",
      "createdAt": "2026-12-01T08:00:00.000Z",
      "updatedAt": "2026-12-01T12:00:00.000Z"
    },
    {
      "id": "nt-4",
      "userId": "u-student-2",
      "type": "grade",
      "title": "Yêu cầu chỉnh sửa bài viết: Đêm tình mùa xuân",
      "message": "Cô Trần Lan Anh đề nghị em bổ sung dẫn chứng và đạt số từ tối thiểu trước khi nộp lại.",
      "link": "student-writing.html",
      "read": false,
      "status": "active",
      "createdAt": "2026-12-03T10:35:00.000Z",
      "updatedAt": "2026-12-03T10:35:00.000Z"
    },
    {
      "id": "nt-5",
      "userId": "u-teacher-1",
      "type": "submission",
      "title": "Học sinh Lê Minh Anh vừa nộp bài 'Vợ nhặt'",
      "message": "Bài làm đạt 236 từ, đang ở trạng thái Chờ chấm trong Phòng chấm Rubric.",
      "link": "teacher-grading.html",
      "read": false,
      "status": "active",
      "createdAt": "2026-12-03T18:12:00.000Z",
      "updatedAt": "2026-12-03T18:12:00.000Z"
    },
    {
      "id": "nt-6",
      "userId": "u-teacher-2",
      "type": "submission",
      "title": "Có 1 bài nộp trễ hạn môn Ngữ văn 12A2",
      "message": "Học sinh Nguyễn Hoàng Nam vừa nộp bài phân tích Chí Phèo sau hạn quy định.",
      "link": "teacher-grading.html",
      "read": false,
      "status": "active",
      "createdAt": "2026-12-06T09:16:00.000Z",
      "updatedAt": "2026-12-06T09:16:00.000Z"
    },
    {
      "id": "nt-7",
      "userId": "u-admin-1",
      "type": "system",
      "title": "Tài khoản hs.thaochi@vanflow.edu.vn đang tạm khóa",
      "message": "Trạng thái disabled được thiết lập từ ngày 25/11/2026 theo yêu cầu xác minh chuyển lớp.",
      "link": "admin-user-management.html",
      "read": false,
      "status": "active",
      "createdAt": "2026-11-25T15:05:00.000Z",
      "updatedAt": "2026-11-25T15:05:00.000Z"
    },
    {
      "id": "nt-8",
      "userId": "u-admin-1",
      "type": "system",
      "title": "Báo cáo học liệu cuối tháng 11",
      "message": "Hệ thống đang lưu trữ 6 tác phẩm chuẩn chương trình và 6 đề viết thực hành.",
      "link": "admin-dashboard.html",
      "read": true,
      "status": "active",
      "createdAt": "2026-12-01T07:00:00.000Z",
      "updatedAt": "2026-12-01T09:00:00.000Z"
    }
  ],
  "systemConfig": [
    {
      "id": "cfg-1",
      "category": "curriculum_topic",
      "key": "topic_hien_dai_45_75",
      "title": "Văn học Việt Nam 1945–1975",
      "value": "Lớp 12 - Học kỳ I & II",
      "description": "Trọng tâm khuynh hướng sử thi và cảm hứng lãng mạn cách mạng.",
      "status": "active",
      "createdAt": "2026-08-01T08:00:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "cfg-2",
      "category": "curriculum_topic",
      "key": "topic_sau_1975",
      "title": "Văn học Việt Nam sau 1975",
      "value": "Lớp 12 - Học kỳ II",
      "description": "Khám phá chiều sâu thế sự, đời tư và sự đổi mới tư duy nghệ thuật.",
      "status": "active",
      "createdAt": "2026-08-01T08:05:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "cfg-3",
      "category": "curriculum_topic",
      "key": "topic_hien_thuc_30_45",
      "title": "Văn học hiện thực phê phán 1930–1945",
      "value": "Lớp 11 - Học kỳ I",
      "description": "Phản ánh hiện thực xã hội và số phận người nông dân trước Cách mạng tháng Tám.",
      "status": "active",
      "createdAt": "2026-08-01T08:10:00.000Z",
      "updatedAt": "2026-10-01T08:00:00.000Z"
    },
    {
      "id": "cfg-4",
      "category": "platform_setting",
      "key": "allow_self_register",
      "title": "Cho phép tự đăng ký tài khoản Học sinh / Giáo viên",
      "value": "true",
      "description": "Bật tính năng đăng ký mới tại trang register.html.",
      "status": "active",
      "createdAt": "2026-08-01T08:15:00.000Z",
      "updatedAt": "2026-11-01T08:00:00.000Z"
    },
    {
      "id": "cfg-5",
      "category": "platform_setting",
      "key": "ai_assistant_enabled",
      "title": "Bật trợ lý AI gợi ý dàn ý, tóm tắt và chấm sơ bộ",
      "value": "true",
      "description": "Kích hoạt bộ 3 tính năng AI-1, AI-2, AI-3 mô phỏng học thuật.",
      "status": "active",
      "createdAt": "2026-08-01T08:20:00.000Z",
      "updatedAt": "2026-11-01T08:00:00.000Z"
    },
    {
      "id": "cfg-6",
      "category": "platform_setting",
      "key": "default_min_essay_words",
      "title": "Số từ tối thiểu mặc định cho bài nghị luận",
      "value": "300",
      "description": "Áp dụng làm giá trị gợi ý khi giáo viên tạo đề viết mới.",
      "status": "active",
      "createdAt": "2026-08-01T08:25:00.000Z",
      "updatedAt": "2026-11-01T08:00:00.000Z"
    }
  ]
};
