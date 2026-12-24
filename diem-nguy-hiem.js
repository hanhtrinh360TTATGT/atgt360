// Mục "Điểm cần chú ý gần trường" (#DIEMNGUYHIEM). Khung trang gọi window.renderDiemNguyHiem(el).
// Quy tắc dữ liệu: mỗi điểm phải có bài báo tra được và ngày đăng. Không ghi điều nguồn không nói.
(function(){
const LOAI={
 xe:{ten:'Ô tô, xe máy dừng đỗ lấn đường',mau:'#b45309',lam:['Đi trên vỉa hè. Nếu vỉa hè bị chiếm, dừng lại nhìn phía sau rồi mới bước xuống lòng đường, đi sát mép phải.','Không bước ra từ khoảng trống giữa hai ô tô đang đỗ, vì xe đang chạy không nhìn thấy em.','Hẹn phụ huynh đón ở chỗ cách cổng một đoạn, không dừng xe ngay trước cổng.']},
 tai:{ten:'Xe tải, xe công trình',mau:'#b91c1c',lam:['Giữ khoảng cách với xe tải, không đi sát bên hông hoặc ngay trước đầu xe. Đó là vùng tài xế khó nhìn thấy.','Khi xe tải bật xi nhan rẽ, dừng hẳn phía sau và chờ xe rẽ xong. Không vượt lên bên phải.','Đi xe đạp, xe đạp điện qua đoạn này thì giảm tốc độ và không đi hàng hai.']},
 qua:{ten:'Qua đường, nút giao',mau:'#1d4ed8',lam:['Qua đường ở nơi có đèn tín hiệu, vạch kẻ, cầu vượt hoặc hầm đi bộ. Nơi không có thì quan sát, chỉ qua khi an toàn và giơ tay ra hiệu.','Đi xe thì giảm tốc độ từ xa và nhìn cả hai phía, kể cả khi mình được ưu tiên.','Cất điện thoại và tháo tai nghe trước khi qua đường.']},
 hep:{ten:'Đường, ngõ hẹp dễ ùn tắc',mau:'#6d28d9',lam:['Đi sớm hoặc về muộn vài phút để tránh lúc đông nhất.','Xuống xe dắt bộ khi vào đoạn đông người.','Xếp hàng đi theo một chiều, không chen vào giữa các xe đang quay đầu.']},
 sat:{ten:'Đường sắt',mau:'#0f766e',lam:['Chỉ đi qua đường ngang có rào chắn, đèn hoặc người gác. Không dùng lối đi tự mở.','Dừng lại trước đường ray, nhìn cả hai phía và lắng nghe trước khi qua.','Không đứng chơi, chụp ảnh hay dừng xe trên đường ray.']},
 hu:{ten:'Mặt đường hư hỏng',mau:'#7c4a03',lam:['Giảm tốc độ từ xa, giữ chắc tay lái. Không lách gấp sang làn bên cạnh.','Tránh các vũng nước vì không biết hố bên dưới sâu bao nhiêu.','Trời tối hoặc mưa thì chọn đường khác nếu có.']},
 hv:{ten:'Học sinh đi xe thiếu an toàn',mau:'#be185d',lam:['Đội mũ đạt chuẩn và cài quai, kể cả khi ngồi sau.','Chưa đủ 16 tuổi thì không điều khiển xe máy điện, xe gắn máy.','Không chở quá số người quy định, không đi hàng ngang.']}
};
// h: hình mô phỏng trong HINH; tr: tên trường trong TRUONG có liên quan. kv: phường, xã mới (để trống nếu bài báo không đủ căn cứ xác định); cu: quận, huyện cũ. src: [tên báo, ngày đăng yyyy-mm-dd, liên kết]
const DIEM=[
{h:'hep',tr:['THPT Trần Nhân Tông'],ten:'Trường THPT Trần Nhân Tông',vt:'Phố Hương Viên, phường Hai Bà Trưng',kv:['Hai Bà Trưng'],cu:'Hai Bà Trưng',l:['xe','hep'],gio:'Giờ tan học',nd:'Mặt đường không rộng. Chỉ cần một số phụ huynh dừng xe dưới lòng đường là xe phía sau bị dồn lại.',moi:'Theo các bài báo tháng 10/2026, công an phường và nhà trường đã phân luồng nên khu vực này thông thoáng hơn trước.',src:[['Cổng Thông tin điện tử Chính phủ, trang Thủ đô Hà Nội','2026-10-22','https://thanglong.chinhphu.vn/ha-noi-to-chuc-lai-viec-don-hoc-sinh-de-giam-un-tac-truoc-cong-truong-103261022112753739.htm'],['Hà Nội Mới','2026-10-21','https://hanoimoi.vn/bai-hoc-chu-dong-xoa-nut-that-giao-thong-truoc-cong-truong-gio-tan-tam-1762197.html']]},
{h:'hep',tr:['THCS Minh Khai'],ten:'Trường THCS Minh Khai',vt:'Ngõ 84 phố Kim Ngưu',kv:['Bạch Mai'],cu:'Hai Bà Trưng',l:['hep'],gio:'Giờ tan trường',nd:'Ngõ trước cổng rộng nhưng thường ùn tắc do hàng quán ăn vặt.',moi:'Bài báo cho biết lực lượng xung kích đã trực tại cổng một số trường và ùn tắc giờ tan trường giảm.',src:[['Hà Nội Mới','2026-10-09','https://hanoimoi.vn/xung-kich-giam-un-tac-giao-thong-tai-cong-truong-hoc-1760175.html']]},
{h:'hep',tr:['THCS Ngô Quyền'],ten:'Trường THCS Ngô Quyền',vt:'Ngõ Quỳnh',kv:['Bạch Mai'],cu:'Hai Bà Trưng',l:['hep','xe'],gio:'Giờ đưa đón',nd:'Cổng trường nằm trong ngõ hẹp. Bài báo nêu đây là nơi cần kẻ vạch và bố trí chỗ dừng đỗ cho xe đưa đón.',moi:'Từ giữa tháng 4 đến cuối tháng 5/2026 có lực lượng xung kích trực tại cổng trường.',src:[['Hà Nội Mới','2026-10-09','https://hanoimoi.vn/xung-kich-giam-un-tac-giao-thong-tai-cong-truong-hoc-1760175.html']]},
{h:'doidau',ten:'Phố Kim Ngưu, gần số nhà 297',vt:'Tuyến đường học sinh đi lại',kv:[],cu:'Hai Bà Trưng',l:['tai'],gio:'Vụ việc xảy ra khoảng 10h05',nd:'Ngày 30/9/2024 xảy ra tai nạn nghiêm trọng giữa xe tải và xe máy điện do một học sinh lớp 10 điều khiển.',src:[['VOV','2024-09-30','https://vov.gov.vn/nu-sinh-lop-10-tu-vong-thuong-tam-sau-va-cham-voi-xe-tai-o-ha-noi-dtnew-1028038?keyDevice=true']]},
{h:'via',tr:['THCS Phan Chu Trinh'],ten:'Trường THCS Phan Chu Trinh',vt:'Phố Nguyễn Công Hoan',kv:['Giảng Võ'],cu:'Ba Đình',l:['xe','qua'],gio:'Giờ cao điểm và giờ tan trường',nd:'Ba trường nằm gần nhau trên một phố. Ô tô đậu kín vỉa hè nên học sinh phải đi xuống lòng đường. Phóng viên ghi nhận nhiều xe chạy nhanh, phanh gấp trước học sinh đang sang đường.',src:[['VOV','2025-10-27','https://vov.vn/xa-hoi/giai-phap-nao-cai-thien-an-toan-giao-thong-khu-vuc-truong-hoc-post1240180.vov']]},
{h:'hep',tr:['THCS Giảng Võ'],ten:'Trường THCS Giảng Võ',vt:'Phường Giảng Võ (bài báo không nêu tên phố)',kv:['Giảng Võ'],cu:'Ba Đình',l:['hep'],gio:'Đầu và cuối giờ học',nd:'Học sinh, phụ huynh và phương tiện tập trung đông trước cổng, dễ ùn tắc và va chạm nếu không tổ chức giao thông hợp lý.',moi:'Ngày 21/9/2026 trường và công an phường ra mắt mô hình cổng trường an toàn giao thông.',src:[['An ninh Thủ đô','2026-09-21','https://anninhthudo.vn/de-cong-truong-khong-con-la-diem-nghen-giao-thong-post669164.antd']]},
{h:'lach',tr:['THCS Tân Mai'],ten:'Trường THCS Tân Mai',vt:'Phố Tân Mai',kv:['Tương Mai'],cu:'Hoàng Mai',l:['qua'],gio:'Khoảng 6h50 sáng',nd:'Xe cộ đông, không giảm tốc độ hay nhường đường. Học sinh và phụ huynh phải lách giữa các làn xe để sang đường. Trường Tiểu học Tân Mai nằm sát bên.',src:[['VOV','2025-10-27','https://vov.vn/xa-hoi/giai-phap-nao-cai-thien-an-toan-giao-thong-khu-vuc-truong-hoc-post1240180.vov']]},
{h:'re',ten:'Nút giao Ngọc Hồi và Vành đai 3',vt:'Đường Đỗ Mười, trước bến xe Nước Ngầm',kv:[],cu:'Hoàng Mai',l:['tai','qua'],gio:'Vụ việc xảy ra khoảng 6h50',nd:'Sáng 17/10/2025 xảy ra tai nạn nghiêm trọng giữa xe tải đang rẽ phải và một học sinh lớp 9 đạp xe đến trường.',src:[['VOV','2025-10-17','https://vov.vn/xa-hoi/be-gai-lop-9-bi-xe-tai-can-thuong-tam-tren-duong-den-truong-o-ha-noi-post1238558.vov'],['Tiền Phong','2025-10-17','https://tienphong.vn/nu-sinh-lop-9-o-ha-noi-va-cham-voi-xe-tai-tren-duong-ngoc-hoi-dan-den-cai-ket-thuong-tam-post1787994.tpo']]},
{h:'taigan',tr:['THCS Gia Thụy'],ten:'Trường THCS Gia Thụy',vt:'Phố Gia Thụy, phường Bồ Đề',kv:['Bồ Đề'],cu:'Long Biên',l:['tai'],gio:'Vụ việc xảy ra khoảng 6h50',nd:'Sáng 24/9/2025 xảy ra tai nạn nghiêm trọng giữa ô tô tải và một học sinh lớp 6, ngay gần cổng trường.',src:[['VietNamNet','2025-09-24','https://vietnamnet.vn/va-cham-voi-o-to-tai-nam-sinh-lop-6-o-ha-noi-tu-vong-2445648.html'],['Báo Xây dựng','2025-09-24','https://baoxaydung.vn/ha-noi-dieu-tra-vu-nam-sinh-lop-6-tu-vong-gan-cong-truong-sau-va-cham-xe-tai-192250924103607292.htm']]},
{h:'hep',ten:'Trường Phổ thông liên cấp Wellspring',vt:'Ngõ 95 phố Ái Mộ, phường Bồ Đề',kv:['Bồ Đề'],cu:'Long Biên',l:['xe','hep'],gio:'Giờ cao điểm đưa đón',nd:'Hàng chục xe đưa đón đỗ gần kín ngõ và khu vực xung quanh. Phụ huynh đỗ xe thành hàng hai.',src:[['Hà Nội Mới','2026-03-16','https://hanoimoi.vn/go-nut-that-giao-thong-truoc-cong-truong-hoc-gio-cao-diem-739102.html']]},
{h:'via',tr:['THCS Từ Liêm 3'],ten:'Trường THCS Từ Liêm 3',vt:'Ngõ 54 Lê Quang Đạo',kv:['Từ Liêm'],cu:'Nam Từ Liêm',l:['xe'],gio:'Khoảng 7h sáng',nd:'Hàng chục ô tô đỗ kín vỉa hè và lấn lòng đường quanh trường, học sinh phải đi xuống lòng đường.',src:[['Dân trí','2026-09-18','https://dantri.com.vn/ban-doc/ha-noi-duong-den-truong-bi-o-to-bua-vay-hoc-sinh-phai-xuong-long-duong-20260918111754815.htm']]},
{h:'khuat',tr:['THPT Xuân Đỉnh','THCS Xuân Đỉnh'],ten:'Cụm trường Tiểu học, THCS, THPT Xuân Đỉnh',vt:'Phường Xuân Đỉnh',kv:['Xuân Đỉnh'],cu:'Bắc Từ Liêm',l:['xe','hep'],gio:'Đông nhất khoảng 17h đến 18h',nd:'Nhiều trường có cổng trên cùng một tuyến đường nên hay ùn tắc vào giờ cao điểm.',moi:'Đây là một trong các điểm thí điểm tổ chức lại giao thông. Báo Công lý ngày 15/11/2025 cho biết ùn tắc ở các điểm thí điểm đã giảm đáng kể.',src:[['Báo Xây dựng','2025-04-11','https://batdongsan.baoxaydung.vn/ha-noi-se-to-chuc-lai-giao-thong-o-150-cong-truong-thuong-xuyen-un-tac-192250411154719137.htm'],['Giáo dục và Thời đại','2024-03-06','https://giaoducthoidai.vn/ngan-chan-o-to-vay-cong-truong-hoc-tao-khong-gian-an-toan-cho-hoc-sinh-post674277.html'],['Công lý','2025-11-15','https://congly.vn/nhan-rong-mo-hinh-cong-truong-an-toan-ha-noi-huong-toi-van-hoa-giao-thong-ben-vung-501408.html']]},
{h:'via',tr:['THCS Nghĩa Tân'],ten:'Trường THCS Nghĩa Tân',vt:'Cầu Giấy (bài báo không nêu tên phố)',kv:['Nghĩa Đô'],cu:'Cầu Giấy',l:['xe','hep'],gio:'Giờ tan học',nd:'Đoạn đường hơn 100 mét có hai trường liền kề. Phụ huynh đỗ xe đầy vỉa hè, tràn xuống lòng đường, cộng thêm hàng quán lấn đường.',src:[['VOV Giao thông','2026-01-27','https://vovgiaothong.vn/newsaudio/cong-truong-an-toan-bai-1-mat-an-toan-ngay-tu-cong-d50204.html']]},
{h:'khuat',tr:['THPT Chuyên Hà Nội - Amsterdam'],ten:'Trường Hà Nội - Toronto và THPT chuyên Hà Nội - Amsterdam',vt:'Khu vực trước cổng hai trường (bài báo không nêu tên phố)',kv:['Yên Hòa'],cu:'Cầu Giấy',l:['hep'],gio:'Bài báo không nêu giờ cụ thể',nd:'Giao thông trước cổng luôn đông đúc, ùn tắc.',src:[['VOV','2025-10-27','https://vov.vn/xa-hoi/giai-phap-nao-cai-thien-an-toan-giao-thong-khu-vuc-truong-hoc-post1240180.vov']]},
{h:'cat',ten:'Đường Lạc Long Quân',vt:'Tuyến đường học sinh đi lại (bài báo không nêu vị trí cụ thể)',kv:[],cu:'Tây Hồ',l:['qua'],gio:'Trên đường đến trường',nd:'Ngày 12/10/2026 một học sinh lớp 10 đi xe đạp điện bị xe máy cắt ngang, ngã xuống đường và gặp tai nạn nghiêm trọng với xe khách 45 chỗ.',src:[['Dân trí','2026-10-15','https://dantri.com.vn/giao-duc/xot-xa-loi-keu-goi-ho-tro-nu-sinh-lop-10-o-ha-noi-bi-tai-nan-thuong-tam-20261015164157085.htm']]},
{h:'hep',tr:['THPT Đống Đa','THCS Tô Vĩnh Diện'],ten:'Trường THPT Đống Đa và THCS Tô Vĩnh Diện',vt:'Khu vực ngõ Quan Thổ 1, phố Tôn Đức Thắng',kv:['Ô Chợ Dừa'],cu:'Đống Đa',l:['hep'],gio:'Giờ tan học',nd:'Hàng nghìn học sinh của ba trường cùng đi qua khu vực này. Chợ dân sinh và hàng quán lấn chiếm lòng đường, ngõ.',src:[['Nhân Dân','2023-05-22','https://nhandan.vn/nguy-hiem-rinh-rap-noi-cong-truong-post753965.html']]},
{h:'hep',tr:['THCS Trung Phụng'],ten:'Trường Tiểu học và THCS Trung Phụng',vt:'Phố Chợ Khâm Thiên',kv:['Văn Miếu - Quốc Tử Giám'],cu:'Đống Đa',l:['hep'],gio:'Giờ đến lớp và giờ tan học',nd:'Trường nằm trong khu dân cư, lối đi nhỏ và hẹp.',src:[['Nhân Dân','2023-05-22','https://nhandan.vn/nguy-hiem-rinh-rap-noi-cong-truong-post753965.html']]},
{h:'tron',tr:['THCS Hà Đông'],ten:'Trường Tiểu học và THCS Hà Đông',vt:'Đường Hoàng Đôn Hòa, nút giao Tô Hiệu kéo dài, phường Hà Đông',kv:['Hà Đông'],cu:'Hà Đông',l:['qua'],gio:'Giờ học sinh đến trường và tan học',nd:'Giao thông quanh trường đang thay đổi. Từ 23/12/2026 thành phố thí điểm 10 đến 15 ngày: làn xe đạp, đảo tròn tại nút giao, giới hạn 30 km/h, cấm đỗ xe quanh trường. Hãy để ý biển báo mới.',src:[['Kinh tế và Đô thị','2026-12-24','https://kinhtedothi.vn/ha-noi-thi-diem-lan-xe-dap-gioi-han-toc-do-30km-h-quanh-truong-hoc.993345.html']]},
{h:'congtrinh',tr:['THCS Newton 5'],ten:'Trường Tiểu học và THCS Newton 5',vt:'Khu đô thị Thanh Hà, xã Bình Minh',kv:['Bình Minh'],cu:'Thanh Oai',l:['tai'],gio:'Giờ đến trường và tan học',nd:'Cần cẩu, xe bơm bê tông của công trình đối diện cổng trường hoạt động cả vào giờ cao điểm. Học sinh phải đi sát lòng đường.',src:[['Dân trí','2026-10-06','https://dantri.com.vn/ban-doc/ha-noi-xe-cho-vat-lieu-xay-dung-lien-tuc-hoat-dong-gio-hoc-sinh-den-truong-20261006105529433.htm']]},
{h:'hep',tr:['THCS Đông Mỹ'],ten:'Trường Tiểu học và THCS Đông Mỹ',vt:'Xã Nam Phù',kv:['Nam Phù'],cu:'Thanh Trì',l:['hep'],gio:'Buổi trưa',nd:'Đường trước cổng hẹp, mặt đường gồ ghề. Xe đưa đón đan xen với xe qua lại.',src:[['Hà Nội Mới','2026-11-01','https://hanoimoi.vn/ap-luc-giao-thong-tai-nhieu-cong-truong-gio-cao-diem-1763774.html']]},
{h:'taigan',tr:['THCS Mai Lâm'],ten:'Trường THCS Mai Lâm',vt:'Đông Anh (bài báo không nêu tên đường)',kv:['Đông Anh'],cu:'Đông Anh',l:['tai'],gio:'Giờ tan học',nd:'Phụ huynh phản ánh xe tải đi sát học sinh.',src:[['Công an Nhân dân','2025-10-01','https://cand.vn/Phong-su/am-anh-hung-than-xa-lo-gio-tan-hoc-i783203']]},
{h:'taigan',tr:['THCS Tiền Phong'],ten:'Trường THCS Tiền Phong',vt:'Mê Linh (bài báo không nêu tên đường)',kv:['Mê Linh'],cu:'Mê Linh',l:['tai'],gio:'Giờ đến trường và tan học',nd:'Xe tải ra vào đúng lúc học sinh đến trường và tan học, đi sát phụ huynh và học sinh.',src:[['Công an Nhân dân','2025-10-01','https://cand.vn/Phong-su/am-anh-hung-than-xa-lo-gio-tan-hoc-i783203']]},
{h:'taigan',tr:['THCS Sài Sơn'],ten:'Trường THCS Sài Sơn',vt:'Cụm trường Sài Sơn, Quốc Oai',kv:['Quốc Oai'],cu:'Quốc Oai',l:['tai','hep'],gio:'Giờ đưa đón',nd:'Cổng trường thường xuyên ùn tắc và có nhiều xe tải lưu thông.',moi:'Đây là một trong các điểm thí điểm tổ chức lại giao thông. Báo Công lý ngày 15/11/2025 cho biết ùn tắc ở các điểm thí điểm đã giảm đáng kể.',src:[['Báo Xây dựng','2025-04-11','https://batdongsan.baoxaydung.vn/ha-noi-se-to-chuc-lai-giao-thong-o-150-cong-truong-thuong-xuyen-un-tac-192250411154719137.htm'],['Công lý','2025-11-15','https://congly.vn/nhan-rong-mo-hinh-cong-truong-an-toan-ha-noi-huong-toi-van-hoa-giao-thong-ben-vung-501408.html']]},
{h:'nga',ten:'Nút giao đường 419 đi xã Hương Sơn',vt:'Đoạn nối từ ngã năm Mỹ Đức',kv:[],cu:'Mỹ Đức',l:['qua'],gio:'Bài báo không nêu giờ cụ thể',nd:'Nút giao gần 4 trường từ tiểu học đến THCS với hơn 4.000 học sinh, khi đó chưa có đèn tín hiệu hay biển báo.',src:[['Báo và Phát thanh, Truyền hình Hà Nội','2026-05-24','https://hanoionline.vn/nga-tu-khong-den-tin-hieu-gay-mat-an-toan-giao-thong-246400238.htm']]},
{h:'ray',ten:'Đường sắt Bắc - Nam dọc Quốc lộ 1A',vt:'Đoạn qua xã Phú Xuyên',kv:['Phú Xuyên'],cu:'Phú Xuyên',l:['sat'],gio:'Hằng ngày, khi đi học và về',nd:'Nhiều trường từ tiểu học đến THPT nằm dọc quốc lộ. Học sinh đi học phải qua các đường ngang và lối đi tự mở cắt qua đường sắt.',src:[['Đại biểu Nhân dân','2025-09-19','https://daibieunhandan.vn/ha-noi-csgt-phoi-hop-cong-an-co-so-bao-dam-an-toan-duong-sat-cho-hoc-sinh-10387218.html']]},
{h:'lach',tr:['THCS Khương Đình','THPT Khương Hạ'],ten:'Trường THCS Khương Đình và trường liên cấp Khương Hạ',vt:'Phố Khương Hạ',kv:['Khương Đình'],cu:'Thanh Xuân',l:['xe','qua'],gio:'Khoảng 8h30 sáng ngày làm thủ tục thi',nd:'Hai trường đối diện nhau. Phụ huynh đỗ xe dưới lòng đường và vỉa hè, giao thông tắc kéo dài, thí sinh khó qua đường.',src:[['VOV','2025-06-06','https://vov.vn/xa-hoi/giao-thong-diem-thi-thcs-khuong-dinh-thanh-xuan-tac-nghen-truoc-gio-lam-thu-tuc-post1205047.vov']]},
{h:'khuat',tr:['THCS Trưng Vương'],ten:'Trường THCS Trưng Vương',vt:'Trung tâm Hà Nội (bài báo không nêu tên phố)',kv:['Cửa Nam'],cu:'Hoàn Kiếm',l:['hep'],gio:'Giờ đến lớp và giờ tan trường',nd:'Phương tiện đông đúc trước cổng trường, cần có lực lượng phân luồng và sắp xếp xe của phụ huynh.',src:[['VTV','2025-09-06','https://vtv.vn/keo-giam-un-tac-giao-thong-truoc-cong-truong-hoc-100250906114137058.htm']]},
{h:'lan',ten:'Đường Ỷ Lan, đoạn Đặng Xá',vt:'Tuyến đường học sinh đi lại',kv:[],cu:'Gia Lâm',l:['hv'],gio:'Vụ việc xảy ra khoảng 20h35',nd:'Tối 9/11/2024 một xe máy vượt ô tô, lấn sang làn ngược chiều và gây tai nạn nghiêm trọng giữa ba xe máy. Những người đi xe đều chưa có giấy phép lái xe.',src:[['Znews','2024-11-12','https://znews.vn/chua-ai-co-bang-trong-vu-tai-nan-khien-hai-hoc-sinh-tu-vong-o-ha-noi-post1510508.html']]},
{h:'re',tr:['THPT Dương Xá','THCS Dương Xá'],ten:'Chân cầu vượt Quốc lộ 5 rẽ vào đường Ỷ Lan',vt:'Dương Xá',kv:['Gia Lâm'],cu:'Gia Lâm',l:['tai','qua'],gio:'Vụ việc xảy ra khoảng 9h40',nd:'Ngày 1/4/2025 xảy ra tai nạn nghiêm trọng giữa xe tải rẽ từ quốc lộ vào đường Ỷ Lan và một xe máy. Trường THPT Dương Xá và THCS Dương Xá có địa chỉ trên đường này.',src:[['Hà Nội Mới','2025-04-01','https://hanoimoi.vn/tai-nan-nghiem-trong-tai-gia-lam-khien-nan-nhan-tu-vong-697513.html'],['Giáo dục và Thời đại (địa chỉ trường)','','https://giaoducthoidai.vn/danh-sach-201-diem-thi-vao-lop-10-nam-2025-tai-ha-noi-post733826.html']]},
{h:'lan',ten:'Quốc lộ 6, đoạn Phú Nghĩa',vt:'Tuyến đường học sinh đi lại',kv:['Phú Nghĩa'],cu:'Chương Mỹ',l:['tai','hv'],gio:'Vụ việc xảy ra khoảng 16h55',nd:'Ngày 16/12/2024 một xe máy chở ba người ở tuổi học sinh lao sang làn đối diện và gặp tai nạn nghiêm trọng với xe tải.',src:[['Hà Nội Mới','2024-12-16','https://hanoimoi.vn/chuong-my-3-hoc-sinh-thuong-vong-duoi-gam-xe-tai-687595.html']]},
{h:'doidau',ten:'Trục đường Minh Trí',vt:'Xã Minh Trí (tên cũ)',kv:['Kim Anh'],cu:'Sóc Sơn',l:['tai'],gio:'Vụ việc xảy ra khoảng 7h',nd:'Sáng 13/1/2025 xảy ra tai nạn nghiêm trọng giữa máy xúc và xe máy chở hai học sinh đi ngược chiều.',src:[['Dân trí','2025-01-13','https://dantri.com.vn/xa-hoi/ha-noi-xe-may-va-cham-voi-may-xuc-2-hoc-sinh-tu-vong-20250113162300935.htm']]},
{h:'khuat',tr:['THCS Nhị Khê'],ten:'Khu vực gần Trường THCS Nhị Khê',vt:'Xã Thường Tín',kv:['Thường Tín'],cu:'Thường Tín',l:['hep'],gio:'Giờ cao điểm',nd:'Từng là một trong các điểm thường xuyên ùn tắc của xã.',moi:'Báo ngày 25/11/2026 cho biết xã đã cơ bản xử lý xong ùn tắc cục bộ tại đây.',src:[['Hà Nội Mới','2026-11-25','https://hanoimoi.vn/xoa-diem-nghen-un-tac-giao-thong-tren-dia-ban-xa-thuong-tin-1767521.html']]},
{h:'dauTran',tr:['THPT Vạn Xuân'],ten:'Khu vực Trường THPT Vạn Xuân - Hoài Đức',vt:'Xã Dương Hòa',kv:['Dương Hòa'],cu:'Hoài Đức',l:['hv'],gio:'Buổi sáng, giờ đến trường',nd:'Cảnh sát giao thông kiểm tra ngày 17/9/2025 và ghi nhận các lỗi không đội mũ bảo hiểm, xe không gương, chưa đủ tuổi điều khiển xe.',src:[['Đại biểu Nhân dân','2025-09-18','https://daibieunhandan.vn/ha-noi-csgt-kiem-tra-dot-xuat-2-diem-truong-xu-ly-hang-chuc-hoc-sinh-vi-pham-10387045.html']]},
{h:'dauTran',tr:['THPT Trần Phú'],ten:'Khu vực Trường THPT Trần Phú - Ba Vì',vt:'Xã Quảng Oai',kv:['Quảng Oai'],cu:'Ba Vì',l:['hv'],gio:'Buổi sáng, giờ đến trường',nd:'Cảnh sát giao thông kiểm tra ngày 17/9/2025 và ghi nhận các lỗi không đội mũ bảo hiểm, xe không gương, chưa đủ tuổi điều khiển xe.',src:[['Đại biểu Nhân dân','2025-09-18','https://daibieunhandan.vn/ha-noi-csgt-kiem-tra-dot-xuat-2-diem-truong-xu-ly-hang-chuc-hoc-sinh-vi-pham-10387045.html']]},
{h:'dauTran',tr:['THPT Thạch Thất','THPT Hai Bà Trưng','THPT Phùng Khắc Khoan'],ten:'Tỉnh lộ 419 và đường quanh các trường THPT',vt:'Khu vực THPT Thạch Thất, Hai Bà Trưng, Phùng Khắc Khoan',kv:['Thạch Thất','Hạ Bằng','Tây Phương'],cu:'Thạch Thất',l:['hv'],gio:'Giờ đến trường và tan học',nd:'Phóng viên ghi nhận học sinh đi xe điện không đội mũ, chở hai đến ba người, chạy nhanh và len lỏi giữa dòng xe.',src:[['Bạn Đường','2023-09-06','https://banduong.vn/thach-that-nhieu-hoc-sinh-luon-xe-dien-khong-mu-bao-hiem-ngay-khai-truong-d8161.html']]},
{h:'oga',ten:'Đường nhánh tỉnh lộ 422',vt:'Từ Nhà máy nước Long Long đến Trường Tiểu học Tân Lập B và cầu Xây, xã Ô Diên',kv:['Ô Diên'],cu:'Đan Phượng',l:['hu'],gio:'Giờ đưa đón',nd:'Mặt đường lồi lõm, ổ gà, bong tróc. Đoạn gần cổng trường đông người, xe máy và xe đạp đi lại khó khăn.',moi:'Xã đã phê duyệt chủ trương sửa đường, dự kiến khởi công quý I/2027.',src:[['Hà Nội Mới','2026-11-28','https://hanoimoi.vn/xa-o-dien-go-noi-lo-mat-an-toan-tren-con-duong-den-truong-1768018.html']]},
{h:'oga',ten:'Đường 21B đang mở rộng',vt:'Tuyến từ xã Ứng Thiên về phường Thanh Liệt',kv:['Ứng Thiên'],cu:'Ứng Hòa',l:['hu'],gio:'Nguy hiểm nhất vào buổi tối',nd:'Đường làm xong từng đoạn. Nắp hố ga cao hoặc thấp hơn mặt đường, có cát bụi, sỏi, đèn đường chỗ có chỗ không.',src:[['Hà Nội Mới','2026-12-08','https://hanoimoi.vn/con-duong-nguy-hiem-1769462.html']]},
{h:'dauTran',tr:['THCS Phúc Lộc'],ten:'Khu vực trường học xã Phúc Lộc',vt:'Có học sinh Trường THCS Phúc Lộc',kv:['Phúc Lộc'],cu:'Phúc Thọ',l:['hv'],gio:'Giờ đến trường',nd:'Công an kiểm tra ngày 25/9/2026, xử lý gần 20 trường hợp: không đội mũ, xe không biển số, thiếu gương, chưa đủ điều kiện điều khiển xe.',src:[['Sức khỏe và Đời sống','2026-09-25','https://suckhoedoisong.vn/hoc-sinh-vi-pham-giao-thong-phuong-tien-duoc-dua-thang-vao-truong-xu-ly-16926092510295464.htm'],['Hà Nội Mới','2026-09-25','https://baomoi.com/siet-chat-an-toan-giao-thong-tai-khu-vuc-cac-truong-hoc-o-xa-phuc-loc-c56132686.epi']]},
{h:'nga',ten:'Ngã tư gần trường học ở Sơn Đông',vt:'Tỉnh lộ 418, đoạn Km0 đến Km3',kv:['Đoài Phương'],cu:'Sơn Tây',l:['qua'],gio:'Giờ cao điểm',nd:'Đường hẹp, uốn cong nên có nhiều điểm mù. Học sinh và người dân qua lại đông, thường xảy ra va chạm.',moi:'Khi đó chủ đầu tư cho biết sẽ nghiên cứu thêm gờ giảm tốc và biển cảnh báo.',src:[['Báo Xây dựng','2025-06-27','https://baoxaydung.vn/ha-noi-nhieu-diem-mu-gay-mat-an-toan-giao-thong-tren-tinh-lo-418-19225062522121411.htm']]},
{h:'oga',tr:['THCS Mậu Lương'],ten:'Đường đến Trường Tiểu học và THCS Mậu Lương',vt:'Nối khu đô thị Thanh Hà với phố Hoàng Công, phường Kiến Hưng',kv:['Kiến Hưng'],cu:'Hà Đông',l:['hu','tai'],gio:'Giờ đi học',nd:'Đường đất sụt lún, nhiều ổ gà, bị đổ phế liệu xây dựng, có xe tải đi qua. Học sinh có nguy cơ ngã xuống mương.',src:[['VOV Giao thông','2024-10-26','https://vovgiaothong.vn/newsaudio/duong-di-hoc-sut-lun-tran-ngap-phe-lieu-d41526.html']]}
];
// ===== Hình mô phỏng nhìn từ trên xuống, vẽ bằng SVG nên không cần mạng =====
const HINH=(function(){
 const xe=(x,y,m,o='')=>`<g transform="translate(${x} ${y})${o}"><rect x="-25" y="-12" width="50" height="24" rx="7" fill="${m}" stroke="#0f172a" stroke-opacity=".35"/><rect x="5" y="-9" width="9" height="18" rx="3" fill="#1e293b"/><rect x="-18" y="-9" width="7" height="18" rx="3" fill="#1e293b"/><rect x="-9" y="-9" width="12" height="18" rx="2" fill="#fff" opacity=".22"/><path d="M23-9v5M23 4v5" stroke="#fef08a" stroke-width="3"/></g>`;
 const tai=(x,y,m='#dc2626',o='')=>`<g transform="translate(${x} ${y})${o}"><rect x="-52" y="-16" width="74" height="32" rx="3" fill="#94a3b8" stroke="#475569"/><path d="M-34-16v32M-16-16v32M2-16v32" stroke="#64748b"/><rect x="25" y="-15" width="26" height="30" rx="5" fill="${m}" stroke="#0f172a" stroke-opacity=".4"/><rect x="38" y="-12" width="8" height="24" rx="2" fill="#1e293b"/><path d="M50-11v6M50 5v6" stroke="#fef08a" stroke-width="3"/></g>`;
 const mu=(m)=>`<circle r="6" fill="${m}" stroke="#fff" stroke-width="1.5"/>`;
 const may=(x,y,m='#0b3d91',o='',tr=false)=>`<g transform="translate(${x} ${y})${o}"><rect x="-16" y="-3.5" width="32" height="7" rx="3.5" fill="#0f172a"/><path d="M9-9v18" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><ellipse cx="-1" rx="6" ry="9" fill="#e2e8f0" stroke="#475569"/>${tr?'<circle r="6" fill="#3b2415"/>':mu(m)}</g>`;
 const ng=(x,y,m='#0b3d91',o='')=>`<g transform="translate(${x} ${y})${o}"><ellipse rx="9" ry="6" fill="#fff" stroke="#475569"/><rect x="-5" y="3" width="10" height="7" rx="2" fill="${m}"/><circle r="4.8" fill="#3b2415"/></g>`;
 const chu=(x,y,t,m='#0f172a',n='#fff',a='middle')=>{const w=t.length*7.6+14,l=a=='start'?x:a=='end'?x-w:x-w/2;return `<g><rect x="${l}" y="${y-15}" width="${w}" height="21" rx="5" fill="${n}"/><text x="${l+w/2}" y="${y}" text-anchor="middle" font-size="13" font-weight="700" fill="${m}">${t}</text></g>`};
 const nguy=(d)=>`<path d="${d}" fill="url(#dnhk)" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>`;
 const di=(d,m='#dc2626')=>`<path d="${d}" fill="none" stroke="${m}" stroke-width="3" stroke-dasharray="7 5" stroke-linecap="round" marker-end="url(#${m=='#dc2626'?'dnhd':'dnhx'})"/>`;
 const cd=(k,s)=>`<g class="dnh-c ${k}">${s}</g>`;
 const truong=(x=20,w=150)=>`<rect x="${x}" y="0" width="${w}" height="34" fill="#f1c27d" stroke="#b9853f"/><path d="M${x} 17h${w}" stroke="#b9853f"/><text x="${x+w/2}" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#5b3a0c" stroke="#f1c27d" stroke-width="5" paint-order="stroke">CỔNG TRƯỜNG</text>`;
 const nha=(x,y,w,h,m='#cbd5e1')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${m}" stroke="#94a3b8"/><path d="M${x} ${y}l${w} ${h}M${x+w} ${y}l${-w} ${h}" stroke="#94a3b8" opacity=".5"/>`;
 const vach=(x)=>[0,1,2,3,4,5].map(i=>`<rect x="${x}" y="${66+i*15}" width="26" height="8" fill="#f8fafc"/>`).join('');
 // đường ngang: vỉa hè trên 34-60, lòng đường 60-155, vỉa hè dưới 155-200
 const duong=`<rect width="360" height="200" fill="#dbe3ea"/><rect y="58" width="360" height="99" fill="#f8fafc"/><rect y="61" width="360" height="93" fill="#59636f"/><path d="M0 107.5h360" stroke="#fde047" stroke-width="2.5" stroke-dasharray="16 12"/>`;
 const cay=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="#4d8b57"/><circle cx="${x-3}" cy="${y-3}" r="6" fill="#6aa873"/>`;
 return {
 via:{t:'Ô tô chiếm vỉa hè, học sinh phải đi xuống lòng đường nơi xe chạy phía sau.',s:duong+truong(200,150)+cay(20,20)+xe(50,47,'#64748b',' rotate(180)')+xe(110,47,'#e2e8f0',' rotate(180)')+xe(170,47,'#7c3aed',' rotate(180)')+xe(230,47,'#0f766e',' rotate(180)')+nguy('M98 64h110v24h-110z')+ng(150,76)+ng(124,76,'#facc15')+cd('trai',xe(316,88,'#dc2626',' rotate(180)'))+di('M282 88h-56')+chu(180,185,'Vỉa hè bị chiếm, phải đi xuống lòng đường')},
 khuat:{t:'Học sinh bước ra từ giữa hai ô tô đang đỗ, xe đang chạy không nhìn thấy.',s:duong+truong(100,160)+xe(110,76,'#e2e8f0',' rotate(180)')+xe(166,76,'#64748b',' rotate(180)')+xe(262,76,'#0f766e',' rotate(180)')+cay(30,20)+nguy('M194 64h40v62h-40z')+cd('xuong',ng(214,78))+cd('phai',xe(60,122,'#dc2626'))+di('M92 122h84')+chu(180,185,'Xe đang chạy không thấy người bước ra')},
 re:{t:'Xe tải rẽ phải, người đi xe đạp ở bên phải nằm trong vùng khuất của tài xế.',s:`<rect width="360" height="200" fill="#dbe3ea"/><path d="M0 40h360v78h-110v82h-100v-82h-150z" fill="#59636f" stroke="#f8fafc" stroke-width="3"/><path d="M0 79h142M258 79h102" stroke="#fde047" stroke-width="2.5" stroke-dasharray="16 12"/><path d="M200 128v72" stroke="#fde047" stroke-width="2.5" stroke-dasharray="14 10"/>`+nha(0,130,130,70)+nha(272,130,88,70)+nha(0,0,360,30)+cay(140,136)+nguy('M52 101h112l14 15h-126z')+cd('re',tai(100,84,'#dc2626'))+cd('phaicham',may(118,109,'#0b3d91'))+di('M158 84c20 2 22 20 22 52')+chu(8,24,'Vùng tài xế không nhìn thấy','#991b1b','#fff','start')},
 taigan:{t:'Xe tải chạy sát học sinh trước cổng trường lúc tan học.',s:duong+truong(105,150)+cay(26,20)+cay(330,20)+ng(150,48)+ng(186,48,'#facc15')+nguy('M84 62h150v20h-150z')+may(120,71,'#0b3d91',' rotate(180)')+may(200,71,'#b45309',' rotate(180)')+cd('trai',tai(292,94,'#dc2626',' rotate(180)'))+di('M234 95h-110')+cd('phaicham',may(60,136,'#475569'))+chu(180,185,'Xe tải đi sát học sinh giờ tan trường')},
 congtrinh:{t:'Xe bơm bê tông và cần cẩu công trình hoạt động đối diện cổng trường.',s:duong+truong(20,140)+`<rect y="160" width="360" height="40" fill="#d6b98c"/><path d="M0 160h360" stroke="#ea580c" stroke-width="6" stroke-dasharray="14 10"/><circle cx="300" cy="182" r="13" fill="#eab308" stroke="#854d0e"/><path d="M300 182L214 60" stroke="#ca8a04" stroke-width="7"/><path d="M300 182L214 60" stroke="#fef08a" stroke-width="2" stroke-dasharray="4 6"/>`+nguy('M184 62h62v44h-62z')+cd('lac','<rect x="203" y="52" width="22" height="16" fill="#64748b" stroke="#0f172a"/>')+tai(74,132,'#ea580c')+ng(70,74)+ng(98,74,'#facc15')+cd('traicham',may(330,84,'#475569',' rotate(180)'))+chu(8,185,'Công trình đối diện cổng trường','#7c2d12','#fff','start')},
 lach:{t:'Học sinh phải lách giữa các làn xe không giảm tốc để sang đường.',s:duong+truong(105,150)+cay(30,20)+cay(330,20)+cay(40,182)+nguy('M160 62h42v91h-42z')+cd('phai',xe(56,130,'#dc2626'))+cd('phai',may(112,142,'#475569'))+cd('trai',xe(310,84,'#0f766e',' rotate(180)'))+cd('trai',may(252,72,'#b45309',' rotate(180)'))+cd('len',ng(174,140)+ng(190,146,'#facc15'))+di('M181 128v-46')+chu(230,185,'Phải lách giữa các làn xe')},
 nga:{t:'Ngã tư không đèn tín hiệu, xe từ nhiều hướng cùng lao vào.',s:`<rect width="360" height="200" fill="#cfe0c8"/><path d="M0 62h140V0h80v62h140v76H220v62h-80v-62H0z" fill="#59636f" stroke="#f8fafc" stroke-width="3"/><path d="M0 100h134M226 100h134M180 0v56M180 144v56" stroke="#fde047" stroke-width="2.5" stroke-dasharray="14 10"/>`+nha(10,8,90,42)+nha(262,8,88,42)+nha(262,150,88,44)+nguy('M142 64h76v72h-76z')+cd('phai',may(70,120,'#0b3d91'))+cd('trai',xe(312,82,'#0f766e',' rotate(180)'))+cd('len',tai(200,186,'#dc2626',' rotate(-90)'))+cd('xuong',may(160,24,'#b45309',' rotate(90)'))+chu(6,185,'Không có đèn tín hiệu','#991b1b','#fff','start')},
 tron:{t:'Nút giao có đảo tròn mới, xe phải giảm tốc và đi vòng quanh đảo.',s:`<rect width="360" height="200" fill="#cfe0c8"/><path d="M0 64h360v72H0zM144 0h72v200h-72z" fill="#59636f"/><circle cx="180" cy="100" r="72" fill="#59636f" stroke="#f8fafc" stroke-width="2"/><path d="M0 128h112M248 72h112" stroke="#4ade80" stroke-width="9"/><circle cx="180" cy="100" r="22" fill="#6aa873" stroke="#f8fafc" stroke-width="4"/><path d="M0 100h104M256 100h104M180 0v24M180 176v24" stroke="#fde047" stroke-width="2.5" stroke-dasharray="12 9"/>`+cd('phai',may(46,128,'#0b3d91'))+xe(136,136,'#dc2626',' rotate(28)')+cd('traicham',xe(320,86,'#0f766e',' rotate(180)'))+di('M150 152c32 14 74-4 78-44','#15803d')+chu(6,20,'Đi chậm, vòng quanh đảo','#14532d','#fff','start')},
 cat:{t:'Xe máy cắt ngang đầu xe đạp điện, xe khách chạy ngay phía sau.',s:duong+nha(0,0,170,34)+nha(180,0,180,34)+cay(330,182)+nguy('M176 110h60v42h-60z')+cd('phai',`<g transform="translate(62 130)"><rect x="-52" y="-15" width="104" height="30" rx="6" fill="#f8fafc" stroke="#475569"/><path d="M-44-9h80M-44 9h80" stroke="#1e293b" stroke-width="4" stroke-dasharray="11 4"/><rect x="40" y="-12" width="8" height="24" rx="2" fill="#1e293b"/><path d="M-50 0h88" stroke="#0f766e" stroke-width="6"/></g>`)+may(178,132,'#0b3d91')+cd('catngang',may(212,100,'#dc2626',' rotate(52)'))+di('M196 74l26 42')+chu(180,185,'Xe máy cắt ngang ngay trước mặt')},
 lan:{t:'Xe máy vượt sang làn ngược chiều, đối đầu xe đang tới.',s:duong+cay(24,20)+cay(120,24)+cay(330,20)+nha(170,0,120,32)+xe(120,130,'#64748b')+nguy('M150 63h92v42h-92z')+cd('phai',may(120,92,'#dc2626',' rotate(-10)'))+cd('trai',tai(304,84,'#0f766e',' rotate(180)'))+di('M60 134c24-2 30-34 52-40')+chu(180,185,'Lấn sang làn ngược chiều để vượt')},
 doidau:{t:'Xe lớn và xe hai bánh đi ngược chiều nhau, khoảng cách rất gần.',s:duong+cay(26,20)+cay(330,20)+nha(60,0,110,32)+nha(190,0,110,32)+nguy('M136 84h86v44h-86z')+cd('phai',tai(76,126,'#dc2626'))+cd('trai',may(280,92,'#0b3d91',' rotate(180)'))+di('M134 122h40')+di('M256 92h-40')+chu(180,185,'Giữ sát mép phải, tránh xa xe lớn')},
 hep:{t:'Đường trước cổng chật, xe dừng đỗ làm lối đi bị thu hẹp.',s:`<rect width="360" height="200" fill="#dbe3ea"/><rect y="66" width="360" height="66" fill="#59636f" stroke="#f8fafc" stroke-width="3"/>`+truong(110,140)+nha(0,0,100,50)+nha(262,0,98,50)+nha(0,148,170,52)+`<path d="M184 138h64l6 16h-76z" fill="#ea580c"/><path d="M196 138l-3 16M212 138l-1 16M228 138l3 16" stroke="#fff" stroke-width="5"/>`+xe(56,80,'#64748b')+xe(296,80,'#e2e8f0')+may(140,76,'#475569',' rotate(40)')+may(166,78,'#b45309',' rotate(60)')+may(214,76,'#475569',' rotate(110)')+may(240,78,'#0f766e',' rotate(140)')+nguy('M112 94h150v36h-150z')+cd('phaicham',xe(84,114,'#dc2626'))+cd('traicham',xe(296,114,'#7c3aed',' rotate(180)'))+ng(170,104)+ng(196,112,'#facc15')+ng(222,102)+chu(268,185,'Lối đi bị thu hẹp')},
 ray:{t:'Lối đi tự mở qua đường sắt không có rào chắn, tàu đang tới.',s:`<rect width="360" height="200" fill="#cfe0c8"/><rect y="70" width="360" height="46" fill="#b8a48c"/>${Array.from({length:23},(_,i)=>`<rect x="${i*16+2}" y="74" width="7" height="38" fill="#6b4f35"/>`).join('')}<path d="M0 83h360M0 103h360" stroke="#475569" stroke-width="4"/><path d="M196 0h40v200h-40z" fill="#8b8f94" opacity=".85"/><path d="M196 83h40M196 103h40" stroke="#334155" stroke-width="4"/>`+nha(20,6,120,46)+nha(262,8,80,42)+nha(20,134,140,30)+nguy('M190 66h52v54h-52z')+cd('phai',`<g transform="translate(66 93)"><rect x="-90" y="-15" width="150" height="30" rx="4" fill="#1d4ed8" stroke="#0f172a"/><path d="M-84 0h130" stroke="#facc15" stroke-width="5"/><path d="M60-15q22 3 22 15t-22 15z" fill="#dc2626"/></g>`)+cd('len',may(216,150,'#0b3d91',' rotate(-90)'))+ng(250,150,'#facc15')+chu(8,190,'Lối tự mở, không có rào chắn','#991b1b','#fff','start')},
 oga:{t:'Mặt đường nhiều ổ gà, xe phải lách và dễ ngã.',s:duong+cay(26,20)+cay(80,24)+nha(210,0,120,32)+[[104,128,20,9],[152,140,14,7],[186,120,24,11],[246,138,17,8],[292,122,14,7],[230,82,18,8]].map(a=>`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${a[2]}" ry="${a[3]}" fill="#2f353c"/><ellipse cx="${a[0]+2}" cy="${a[1]+1}" rx="${a[2]*.65}" ry="${a[3]*.6}" fill="#7dabc9"/>`).join('')+nguy('M80 108h232v44h-232z')+cd('lang',may(62,130,'#0b3d91'))+di('M84 128c24-34 40-38 66-28')+cd('trai',xe(316,80,'#dc2626',' rotate(180)'))+chu(180,185,'Tránh ổ gà dễ lấn sang làn bên kia')},
 dauTran:{t:'Học sinh không đội mũ, chở ba, đi hàng ngang giữa dòng xe.',s:duong+truong(200,140)+cay(40,20)+cay(140,22)+nguy('M130 78h80v68h-80z')+cd('phaicham',`<g transform="translate(166 131)"><rect x="-22" y="-3.5" width="44" height="7" rx="3.5" fill="#0f172a"/><path d="M14-9v18" stroke="#0f172a" stroke-width="3"/>${[-13,-2,9].map(x=>`<ellipse cx="${x}" rx="5.5" ry="9" fill="#e2e8f0" stroke="#475569"/><circle cx="${x}" r="5" fill="#3b2415"/>`).join('')}</g>`+may(172,109,'','',true)+may(164,91,'','',true))+cd('trai',xe(318,86,'#dc2626',' rotate(180)'))+cd('phai',xe(46,130,'#64748b'))+chu(180,185,'Không đội mũ, chở ba, dàn hàng ngang')}
 };
})();
const DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="dnhk" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#ef4444" opacity=".2"/><rect width="4" height="9" fill="#ef4444" opacity=".42"/></pattern><marker id="dnhd" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0l10 5-10 5z" fill="#dc2626"/></marker><marker id="dnhx" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0l10 5-10 5z" fill="#15803d"/></marker></defs></svg>';
const hinh=k=>`<figure class="dnh-h"><svg viewBox="0 0 360 200" role="img" aria-label="${HINH[k].t}">${HINH[k].s}</svg><figcaption>Hình mô phỏng loại nguy cơ, không phải ảnh hiện trường. Ví dụ: ${HINH[k].t}</figcaption></figure>`;
// Trường theo phường, xã mới (chính quyền địa phương 2 cấp, từ 1/7/2025). Mỗi trường: "loại tên|địa chỉ|tên các trường cũ đã gộp vào".
// Loại: P = THPT, N = THCS và THPT, C = THCS, L = Tiểu học và THCS.
// THPT: danh mục mã trường THPT 2026. THCS: danh sách sau đợt sắp xếp trường tháng 8/2026.
const TRUONG={
'Hoàn Kiếm':'C Hoàn Kiếm||Thanh Quan,Lê Lợi;C Nguyễn Du|44-46 Hàng Quạt',
'Cửa Nam':'P Trần Phú - Hoàn Kiếm|8 Hai Bà Trưng;P Việt Đức|47 Lý Thường Kiệt;C Ngô Sĩ Liên|27-29 Hàm Long;C Trưng Vương|Phố Hàng Bài',
'Ba Đình':'P Phan Đình Phùng|30 Phan Đình Phùng;C Ba Đình||Nguyễn Công Trứ,Nguyễn Tri Phương,Mạc Đĩnh Chi',
'Ngọc Hà':'P Hoàng Long|Ngõ 189, 267 Hoàng Hoa Thám;C Ngọc Hà||Ba Đình,Hoàng Hoa Thám,Thống Nhất',
'Giảng Võ':'P Nguyễn Trãi - Ba Đình|50 Nam Cao;P Phạm Hồng Thái|1 Nguyễn Văn Ngọc;P Thực nghiệm Khoa học Giáo dục|50, 52 Liễu Giai;C Giảng Võ||Phan Chu Trinh,Nguyễn Trãi;C Giảng Võ 2;C Thành Công||Thăng Long',
'Hai Bà Trưng':'P Trần Nhân Tông|15 phố Hương Viên;C Lê Ngọc Hân|Phố Lò Đúc;C Tây Sơn|Phố Trần Nhân Tông;C Trưng Nhị|Phố Hương Viên;L Lương Yên|Ngõ 63 phố Lương Yên',
'Vĩnh Tuy':'P Vinschool|Times City, 458 Minh Khai;C Mai Động|1 đường Lĩnh Nam|Hai Bà Trưng',
'Bạch Mai':'P Đoàn Kết|174 Hồng Mai;P Thăng Long|44 Tạ Quang Bửu;P Hoàng Diệu|9 Bùi Ngọc Dương;P Tạ Quang Bửu|92 Lê Thanh Nghị;C Ngô Gia Tự||Tô Hoàng;C Ngô Quyền||Quỳnh Mai,Minh Khai;C Nguyễn Phong Sắc||Hà Huy Tập',
'Đống Đa':'P Lê Quý Đôn - Đống Đa|195 ngõ Xã Đàn 2;P Quang Trung - Đống Đa|178 đường Láng;C Đống Đa||Bế Văn Đàn,Quang Trung;C Thái Thịnh||Thịnh Quang',
'Kim Liên':'P Kim Liên|1 ngõ 4C Đặng Văn Ngữ;P Phùng Khắc Khoan - Kim Liên|85 Lương Định Của;P TH School|4-6 Chùa Bộc;C Đống Đa|28 Lương Định Của;C Khương Thượng||Phương Mai,Tam Khương',
'Văn Miếu - Quốc Tử Giám':'C Văn Miếu - Quốc Tử Giám||Trung Phụng,Huy Văn;L Lý Thường Kiệt',
'Láng':'P Phan Huy Chú - Đống Đa|34 ngõ 49 Huỳnh Thúc Kháng;P Alfred Nobel|28 Huỳnh Thúc Kháng;P Bắc Hà|1A ngõ 538 đường Láng;L Huỳnh Thúc Kháng||Láng Thượng,Láng Hạ',
'Ô Chợ Dừa':'P Đống Đa|10 ngõ Quan Thổ 1, Tôn Đức Thắng;P Hoàng Cầu|418 đường La Thành;P Văn Lang|160 Tôn Đức Thắng;C Cát Linh||Tô Vĩnh Diện;C Nguyễn Trường Tộ|28 ngõ 371 La Thành',
'Hồng Hà':'P Đinh Tiên Hoàng|10 Chương Dương Độ;P Hồng Hà|10 Chương Dương Độ;C Hồng Hà||Tứ Liên,Phúc Xá;L Chương Dương|Phố Vọng Hà',
'Lĩnh Nam':'C Lĩnh Nam||Trần Phú',
'Hoàng Mai':'P Hoàng Văn Thụ|234 đường Lĩnh Nam;P Trương Định|204 phố Tân Mai;P Mai Hắc Đế|Ngõ 431 Tam Trinh;P Trần Quang Khải|Ngách 1277/26 Giải Phóng;C Hoàng Mai|Khu đô thị Gamuda;C Thịnh Liệt||Yên Sở',
'Vĩnh Hưng':'L Nam Dư||Lĩnh Nam;L Tân Khai||Vĩnh Tuy;L Thanh Đàm||Thanh Trì;L Vĩnh Hưng|146 phố Đông Thiên',
'Tương Mai':'P Đông Kinh|18C Tam Trinh;P Nguyễn Đình Chiểu|Lô 12 Đền Lừ II;P Văn Hiến|18C Tam Trinh;C Giáp Bát||Phương Liệt;C Hoàng Văn Thụ||Đền Lừ;C Tân Định|35 Nguyễn An Ninh;C Tân Mai|147 phố Tân Mai',
'Định Công':'P Quốc tế Thăng Long|Khu đô thị Bắc Linh Đàm;P Ngôi Sao Hà Nội - Hoàng Mai|Khu đô thị Kim Văn - Kim Lũ;C Định Công',
'Hoàng Liệt':'P Việt Nam - Ba Lan|1 ngõ 48 đường Ngọc Hồi;C Hoàng Liệt||Linh Đàm',
'Yên Sở':'P Galileo|88 Trần Thủ Độ;C Chu Văn An;L Tứ Hiệp|Tứ Hiệp, Thanh Trì (tên cũ)',
'Thanh Xuân':'P Chuyên Khoa học Tự nhiên|182 Lương Thế Vinh;P Nhân Chính|Phố Ngụy Như Kon Tum;P Chuyên Khoa học Xã hội và Nhân văn|336 Nguyễn Trãi;P Đào Duy Từ|182 Lương Thế Vinh;P Nguyễn Tất Thành|54 Vũ Trọng Phụng;P Hoàng Mai|54A2 Vũ Trọng Phụng;P SenTia|19 Tố Hữu, khu đô thị Phùng Khoang;C Nhân Chính|17 ngõ 134 Quan Nhân;C Thanh Xuân|203 Nguyễn Huy Tưởng;C Việt Nam - Angiêri|Phố Nguyễn Quý Đức',
'Khương Đình':'P Khương Đình|Ngõ 29/78 Khương Hạ;P Khương Hạ|31 Khương Hạ;P Hồ Tùng Mậu|18 Khương Hạ;P Huỳnh Thúc Kháng|131 Nguyễn Trãi;C Khương Đình||Nguyễn Trãi;C Kim Giang||Hạ Đình',
'Phương Liệt':'P May|Lô 18 khu đô thị Định Công;L Phương Liệt||Khương Mai',
'Cầu Giấy':'P Chuyên Đại học Sư phạm|136 Xuân Thủy;P Chuyên Ngoại ngữ|2 Phạm Văn Đồng;N Nguyễn Tất Thành|136 Xuân Thủy;P Đa Trí Tuệ|Khu đô thị Dịch Vọng;C Cầu Giấy A||Dịch Vọng,Hạ Yên Quyết;C Cầu Giấy B||Dịch Vọng Hậu,Trương Công Giai',
'Nghĩa Đô':'P Cầu Giấy|Ngõ 118 Nguyễn Khánh Toàn;P Hà Thành|36A Phạm Văn Đồng;P Nguyễn Bỉnh Khiêm - Cầu Giấy|6 Trần Quốc Hoàn;P Nguyễn Huệ|Khu đô thị Nam Cường, ngõ 234 Hoàng Quốc Việt;P Everest|Ngõ 106 Hoàng Quốc Việt;C Lê Quý Đôn|Đường Nguyễn Văn Huyên;C Nghĩa Tân|Đường Tô Hiệu;L Nghĩa Đô',
'Yên Hòa':'P Chuyên Hà Nội - Amsterdam|1 Hoàng Minh Giám;P Yên Hòa|251 Nguyễn Khang;P Einstein|169 Nguyễn Ngọc Vũ;P Lương Thế Vinh|35 Đinh Núp;P Lương Văn Can|Khu đô thị Nam Trung Yên;P Lý Thái Tổ|165 Hoàng Ngân;P Nguyễn Siêu|35 Mạc Thái Tổ;C Trần Duy Hưng|5 Nguyễn Xuân Linh;C Cầu Giấy|Đường Nguyễn Xuân Nham;C Trung Hòa||Nam Trung Yên;C Yên Hòa||Nguyễn Như Uyên',
'Tây Hồ':'P Chuyên Chu Văn An|10 Thụy Khuê;P Đông Đô|8 Võng Thị;P Phan Chu Trinh|133 Trịnh Công Sơn;P Horizon|98 Tô Ngọc Vân;L Chu Văn An|17 Thụy Khuê;L Đông Thái|149 Trích Sài;L Quảng Tân||Quảng An,Nhật Tân;L Tây Hồ||Xuân La',
'Phú Thượng':'P Tây Hồ|41 phố Phú Thượng;P Hà Nội Academy|Khu đô thị Nam Thăng Long;L Phú Thượng|37 Phú Gia',
'Tây Tựu':'C Tây Tựu||Minh Khai;C Bắc Từ Liêm',
'Phú Diễn':'P Nguyễn Thị Minh Khai|4 Võ Quý Huân;P Hermann Gmeiner|2 Doãn Kế Thiện;P Newton|Khu đô thị TNR Goldmark City;C Phú Diễn||Phúc Diễn,Phú Diễn A',
'Xuân Đỉnh':'P Xuân Đỉnh|178 đường Xuân Đỉnh;P Dewey|Khu đô thị Tây Hồ Tây;C Xuân Đỉnh|188 đường Xuân Đỉnh',
'Đông Ngạc':'P Đoàn Thị Điểm|Khu đô thị Bắc Cổ Nhuế;C Đông Ngạc||Đức Thắng,Thụy Phương;C Đông Ngạc A||Cổ Nhuế 2,Chế Lan Viên;L Đông Ngạc',
'Thượng Cát':'P Thượng Cát|Đường Sùng Khang;C Thượng Cát||Liên Mạc;L Nguyễn Thị Minh Khai|Khu đô thị Tây Tựu',
'Từ Liêm':'P Năng khiếu TDTT Hà Nội|38 Lê Đức Thọ;N Trần Quốc Tuấn|Tổ dân phố số 3 Phú Mỹ;P Mỹ Đình|89 đường Mỹ Đình;P M.V. Lô-mô-nô-xốp|Khu đô thị Mỹ Đình 2;P Marie Curie|Phố Trần Văn Lai;P Trí Đức|Tổ dân phố số 5 Phú Mỹ;P Việt Úc Hà Nội|Khu đô thị Mỹ Đình 1;P Lê Quý Đôn|Đường Hàm Nghi, khu đô thị Mỹ Đình 1;C Từ Liêm 1||Mai Dịch,Cầu Diễn;C Từ Liêm 2||Mỹ Đình 1,Mỹ Đình 2;C Từ Liêm 3||Mễ Trì,Phú Đô',
'Xuân Phương':'P Xuân Phương|Khu đô thị mới Xuân Phương;P Nguyễn Văn Huyên|55A Nhuệ Giang;P Xuân Thủy|Trung tâm Huấn luyện thể thao quốc gia Hà Nội, Tu Hoàng;P Phenikaa|Tổ dân phố số 8 Tu Hoàng;P FPT Tây Hà Nội|Phố Kiều Mai;C Nam Từ Liêm|26 phố Thị Cấm;C Xuân Phương||Phương Canh,Lý Nam Đế',
'Tây Mỗ':'P Đại Mỗ|Tổ dân phố An Thái;P Phạm Văn Đồng|Khu đô thị Geleximco;P Vinschool Smart City|Khu đô thị Tây Mỗ - Đại Mỗ;C Tây Mỗ||Tây Mỗ 3,Nguyễn Quý Đức',
'Đại Mỗ':'P Trung Văn|Phố Tố Hữu;P Olympia|Khu đô thị Trung Văn;P Trần Thánh Tông|Trường Cao đẳng Xây dựng số 1, Trung Văn;C Đại Mỗ||Trung Văn;L Nguyễn Du|Trung Văn',
'Long Biên':'P Thạch Bàn|Phố Vũ Đình Tụng;C Long Biên||Thạch Bàn;L Cự Khối|Tổ 11 Cự Khối',
'Bồ Đề':'P Nguyễn Gia Thiều|27 ngõ 298 Ngọc Lâm;P Tây Sơn|2/167 Gia Quất;P Vạn Xuân - Long Biên|56 Hoàng Như Tiếp;P Wellspring - Mùa Xuân|95 phố Ái Mộ;C Ái Mộ|Phố Ngọc Lâm;C Gia Thụy|Phố Gia Thụy;C Ngọc Lâm||Bồ Đề;C Ngọc Thụy||Lý Thường Kiệt;L Gia Quất',
'Việt Hưng':'P Lý Thường Kiệt|Tổ 11 Thượng Thanh;P Lê Văn Thiêm|44 phố Ô Cách;C Đức Giang||Ngô Gia Tự;C Giang Biên||Lý Sơn;C Thượng Thanh||Thanh Am;C Việt Hưng||Đô thị Việt Hưng',
'Phúc Lợi':'P Phúc Lợi|Tổ 4;P Vinschool The Harmony|Đường Chu Huy Mân;C Phúc Lợi||Lê Quý Đôn;C Sài Đồng||Nguyễn Bỉnh Khiêm,Phúc Đồng',
'Hà Đông':'P Lê Lợi|72 Bà Triệu;P Lê Quý Đôn - Hà Đông|4 Nhuệ Giang;P Quang Trung - Hà Đông|Ngõ 2 đường Quang Trung;P Hà Đông|Khu đô thị Mộ Lao;P Phan Bội Châu|Khu đô thị Văn Quán;P Xa La|Khu đô thị Xa La;P Ngô Gia Tự|Ngõ 2 Xa La;P Quốc tế Nhật Bản|84A Nguyễn Thanh Bình;P Lê Hồng Phong|Khu đô thị Ngân Hà Vạn Phúc, phố Tố Hữu;C Lê Lợi|Phố Lê Lợi;C Nguyễn Trãi|2 Nguyễn Thị Minh Khai;C Trần Đăng Ninh|Khu đấu giá Ngô Thì Nhậm;C Trần Phú;C Văn Khê|La Khê;C Văn Yên|Phúc La;L Lê Hồng Phong|Phố Lê Hồng Phong;L Vạn Phúc|Khối Độc Lập;L Hà Đông|Đường Hoàng Đôn Hòa',
'Dương Nội':'P Chuyên Nguyễn Huệ|560B Quang Trung;P H.A.S|Khu đô thị Lê Trọng Tấn - Geleximco;P Quốc tế Việt Nam;P Lômônôxốp Tây Hà Nội|Khu đô thị Lê Trọng Tấn;C Dương Nội|101 đường Chùa Võ;C Lê Quý Đôn|Khu đô thị Dương Nội',
'Yên Nghĩa':'C Yên Nghĩa||Đồng Mai',
'Phú Lương':'P Trần Hưng Đạo - Hà Đông|157 phố Xốm;C Phú Lương;L Phú Cường;L Phú Lãm|Thanh Lãm',
'Kiến Hưng':'P Ban Mai|Khu đô thị Văn Phú;P Marie Curie - Hà Đông|Khu đô thị Văn Phú;C Kiến Hưng|Đa Sỹ;C Phú La|Phố Văn Phú;L Mậu Lương',
'Thanh Liệt':'P Trần Hưng Đạo - Thanh Xuân|Ngõ 477 Nguyễn Trãi;P Tô Hiến Thành|42 Lương Ngọc Quyến;C Chu Văn An;C Phạm Tu||Tân Triều,Thanh Xuân Nam,Nguyễn Lân',
'Thanh Trì':'P Ngọc Hồi|Đường Lưu Phái;L Thanh Trì||Yên Mỹ',
'Đại Thanh':'P Ngô Thì Nhậm|Đội 1, Tả Thanh Oai;C Đỗ Ngọc Du|Tả Thanh Oai;C Vương Thừa Vũ||Vĩnh Quỳnh',
'Nam Phù':'P Đông Mỹ|Thôn 1 Đông Mỹ;P Lê Thánh Tông|Thôn Việt Yên;L Đông Mỹ|Thôn 1 Đông Mỹ;L Nam Phù||Ngũ Hiệp',
'Ngọc Hồi':'P Nguyễn Quốc Trinh|Thôn Đại Áng;C Ngọc Hồi||Đại Áng;L Liên Ninh',
'Chương Mỹ':'P Chương Mỹ A|42 khu Yên Sơn;P Đặng Tiến Đông|Thôn 4;C Ngô Sỹ Liên|Chúc Sơn',
'Phú Nghĩa':'C Phú Nghĩa A||Phú Nghĩa,Trung Hòa;C Phú Nghĩa B||Đông Phương Yên,Đông Sơn,Thanh Bình',
'Xuân Mai':'P Lâm Nghiệp|Thôn Tân Xuân;P Xuân Mai|Thôn Tân Bình;P Ngô Sỹ Liên|Thôn Chiến Thắng;C Tân Tiến||Nam Phương Tiến A,Nam Phương Tiến B;C Thủy Xuân Tiên||Bê Tông;C Xuân Mai||Xuân Mai A,Xuân Mai B',
'Trần Phú':'P Nguyễn Văn Trỗi|Thôn An Thuận 2;C Trần Phú A||Trần Phú,Lương Mỹ;C Trần Phú B||Hữu Văn,Hoàng Văn Thụ,Mỹ Lương',
'Hòa Phú':'P Chương Mỹ B|Thôn Hòa Xá;C Hòa Phú||Thượng Vực,Văn Võ,Phú Nam An,Hòa Chính,Đồng Phú,Hồng Phong,Đồng Lạc',
'Quảng Bị':'P Chúc Động|Thôn Bến;C Quảng Bị 1||Quảng Bị,Tốt Động;C Quảng Bị 2||Hợp Đồng,Hoàng Diệu,Lam Điền',
'Sơn Tây':'P Hữu Nghị 80|109 đường Đền Và;P Chuyên Sơn Tây|57 đường Đền Và;C Sơn Tây||Viên Sơn,Phú Thịnh,Đường Lâm,Ngô Quyền,Phùng Hưng,Trung Hưng,Sơn Lộc',
'Tùng Thiện':'P Tùng Thiện|20 phố Tùng Thiện;P Xuân Khanh|175 đường Đá Bạc;C Tùng Thiện||Thanh Mỹ,Trung Sơn Trầm,Xuân Khanh,Xuân Sơn',
'Đoài Phương':'C Đoài Phương||Cổ Đông,Sơn Đông,Kim Sơn',
'Thượng Phúc':'P Lý Tử Tấn|Thôn Lộc Dư;C Dương Trực Nguyên||Dũng Tiến,Nghiêm Xuyên;L Thượng Phúc||Nguyễn Trãi,Quất Động',
'Thường Tín':'P Nguyễn Trãi - Thường Tín|Thôn Thượng Đình;P Thường Tín|Đường Doãn Tuế;C Khánh Hà;C Nguyễn Trãi A;C Văn Bình',
'Chương Dương':'P Tô Hiệu - Thường Tín|Thôn An Duyên;C Chương Dương 1||Tô Hiệu,Thắng Lợi,Lê Lợi;C Chương Dương 2||Thư Phú,Chương Dương,Tự Nhiên',
'Hồng Vân':'P Vân Tảo|34 Vân Hòa;C Hồng Vân 1||Vân Tảo,Hồng Vân,Ninh Sở;C Hồng Vân 2||Hà Hồi,Duyên Thái,Liên Phương',
'Phú Xuyên':'P Phú Xuyên A|Thôn Phú Mỹ;C Nam Phong|Thôn Phong Triều;C Phú Xuyên|Thôn Thao Chính;C Trần Phú|Thôn Thao Chính;C Vạn Điểm|Thôn Vạn Điểm',
'Phượng Dực':'P Đồng Quan|Thôn Phượng Vũ',
'Chuyên Mỹ':'P Tân Dân|Thôn Đại Nghiệp;C Chuyên Mỹ||Tân Dân,Vân Từ,Phú Yên,Châu Can',
'Đại Xuyên':'P Phú Xuyên B|Thôn Tri Thủy;P Nguyễn Bỉnh Khiêm|Thôn Vĩnh Thượng;C Đại Xuyên||Phúc Tiến,Bạch Hạ,Tri Thủy;C Minh Tân||Quang Lãng,Khai Thái',
'Thanh Oai':'P Thanh Oai A|Thôn Văn Quán;P IVS|Tổ 1 Kim Bài;C Kim Bài||Nguyễn Trực,Đỗ Động;C Phương Trung;C Thanh Oai||Kim An,Kim Thư,Thanh Mai',
'Bình Minh':'C Bình Minh||Thanh Cao;C Cao Viên;C Trần Hưng Đạo||Bích Hòa,Cự Khê;L Newton 5|Khu đô thị Thanh Hà',
'Tam Hưng':'P Thanh Oai B|Thôn Tê Quả;P Thanh Xuân|Thôn Đại Định;C Tam Hưng 1||Tam Hưng,Mỹ Hưng;C Tam Hưng 2||Thanh Văn,Thanh Thùy',
'Dân Hòa':'P Nguyễn Du|Km 16+500 Quốc lộ 21B;C Hồng Dương||Tân Ước,Liên Châu;C Nguyễn Đức Lượng||Xuân Dương,Cao Dương',
'Vân Đình':'P Ứng Hòa A|175 thôn Nguyễn Thượng Hiền;P Nguyễn Thượng Hiền|2 đường Đê Thanh Ấm;C Vân Đình 1||Cao Thành,Sơn Công,Đồng Tiến,Vân Đình;C Vân Đình 2||Phương Tú,Tảo Dương Văn',
'Ứng Thiên':'P Trần Đăng Ninh|Thôn Miêng Hạ;C Bùi Bằng Đoàn;C Ứng Thiên',
'Hòa Xá':'P Lưu Hoàng|Thôn Ngoại Hoàng;C Hòa Xá||Vạn Thái,Hòa Nam;C Hồng Quang||Hòa Phú,Phù Lưu,Lưu Hoàng,Đội Bình',
'Ứng Hòa':'P Đại Cường|Thôn Kim Giang;P Ứng Hòa B|Thôn Đồng Xung;C Ứng Hòa A||Hòa Lâm,Trầm Lộng,Đại Hùng,Đại Cường,Đông Lỗ;C Ứng Hòa B||Trung Tú,Đồng Tân,Minh Đức,Kim Đường',
'Mỹ Đức':'P Hợp Thanh|Ngõ 184 đường Sạt Nỏ;P Mỹ Đức A|Thôn Văn Giang;C Mỹ Đức|Đại Nghĩa|An Phú,Hợp Thanh,Đại Hưng,Đại Nghĩa,Phù Lưu Tế,Trinh Tiết;L Mỹ Đức|Đại Nghĩa',
'Hồng Sơn':'P Mỹ Đức B|Thôn Tảo Khê;L Hồng Sơn||An Mỹ;L Hợp Tiến;L Lê Thanh;L Xuy Xá||Phùng Xá',
'Phúc Sơn':'C Phúc Sơn A||Phúc Lâm,Đồng Tâm;C Phúc Sơn B||Tuy Lai,Thượng Lâm;L Phúc Sơn||Mỹ Thành,Bột Xuyên',
'Hương Sơn':'P Mỹ Đức C|Thôn Đốc Tín;C Hương Sơn',
'Minh Châu':'C Minh Châu',
'Quảng Oai':'P Quảng Oai|288 đường Quảng Oai;P Trần Phú - Ba Vì|3 ngõ 107 Quảng Oai;C Quảng Oai 1||Tây Đằng,Cam Thượng,Chu Minh;C Quảng Oai 2||Tản Đà,Thụy An',
'Vật Lại':'P Lương Thế Vinh - Ba Vì|Thôn Tân Phú Mỹ;C Đồng Thái||Phú Châu,Thái Hòa;C Vật Lại||Phú Sơn',
'Cổ Đô':'P Ngô Quyền - Ba Vì|Thôn Chợ Mơ;C Cổ Đô 1||Vạn Thắng,Phú Đông,Phong Vân;C Cổ Đô 2||Tản Hồng,Châu Sơn,Phú Phương,Phú Cường,Cổ Đô',
'Bất Bạt':'P Bất Bạt|Thôn Khê Thượng;L Bất Bạt A;L Bất Bạt B;L Bất Bạt C',
'Suối Hai':'P Ba Vì|Thôn 7;P Dân tộc Nội trú|Thôn 7;C Suối Hai',
'Ba Vì':'P Minh Quang|Thôn Lặt;C Ba Vì||Minh Quang,Khánh Thượng;L Ba Vì||Yên Sơn',
'Yên Bài':'',
'Phúc Thọ':'P Hữu Nghị T78|Thôn Ổ Thôn;P Hồng Đức|Thôn Phụng Thượng 1;C Bùi Gia Ấp||Thọ Lộc,Tích Giang,Trạch Mỹ Lộc;C Hai Bà Trưng||Phụng Thượng,Thị trấn Phúc Thọ;C Trịnh Thế Xương||Long Xuyên,Phúc Hòa,Thượng Cốc',
'Phúc Lộc':'P Phúc Thọ|Thôn Nghĩa Lộ;P Vân Cốc|Thôn Nam Hà 5;C Phúc Lộc||Võng Xuyên,Võng Xuyên B,Sen Phương;C Vân Cốc||Vân Nam,Vân Phúc,Vân Hà,Xuân Đình',
'Hát Môn':'P Ngọc Tảo|Thôn Ngọc Tảo 8;C Hát Môn;C Tam Hiệp',
'Thạch Thất':'P Thạch Thất|120 đường 420;C Thạch Thất 1||Phú Kim,Liên Quan,Kim Quan,Thạch Thất;C Thạch Thất 2||Cẩm Yên,Đại Đồng,Lại Thượng',
'Hạ Bằng':'P Hai Bà Trưng|Thôn Mục Uyên 1;C Hạ Bằng 1||Đồng Trúc,Cần Kiệm,Hạ Bằng;C Hạ Bằng 2||Bình Yên,Tân Xã',
'Tây Phương':'P Phùng Khắc Khoan|181 đường 419, thôn Bình Xá;P Minh Hà|1 đường H28 Canh Nậu;P Phan Huy Chú - Thạch Thất|Thôn Bình Xá;C Tây Phương|Thôn Yên',
'Hòa Lạc':'P Khoa học Giáo dục|Khu đô thị Đại học Quốc gia Hà Nội;P FPT|Km 29, Khu công nghệ cao Hòa Lạc;P TH School Hòa Lạc|Khu công nghệ cao Hòa Lạc;C Thạch Hòa|Thôn 1, Thạch Hòa',
'Yên Xuân':'P Bắc Lương Sơn|Thôn 2 Yên Bình;C Yên Xuân|Thôn Yên Bình 1|Yên Bình,Tiến Xuân,Yên Trung,Đông Xuân',
'Quốc Oai':'P Quốc Oai|Thôn Phủ Quốc;P Phan Huy Chú - Quốc Oai|Thôn Sài Khê;C Quốc Oai 1||Quốc Oai,Kiều Phú,Thạch Thán;C Quốc Oai 2||Sài Sơn,Phượng Cách,Yên Sơn',
'Hưng Đạo':'P Cao Bá Quát - Quốc Oai;P Nguyễn Trực|Thôn Đồng Lư;C Hưng Đạo A||Cộng Hòa,Đồng Quang;C Hưng Đạo B||Đại Thành,Tân Hòa,Tân Phú',
'Kiều Phú':'P Minh Khai|Thôn Đĩnh Tú;C Kiều Phú 1||Ngọc Liệp,Ngọc Mỹ,Liệp Tuyết;C Kiều Phú 2||Nghĩa Hương,Cấn Hữu,Tuyết Nghĩa',
'Phú Cát':'C Phú Cát||Phú Mãn,Hòa Thạch,Đông Yên',
'Hoài Đức':'P Hoài Đức A|Thôn Yên Bệ;P Bình Minh|2 đường Vạn Xuân;P Việt Hoàng|Km 15 Quốc lộ 32;C Hoài Đức||Kim Chung,Di Trạch;C Lý Nam Đế||Đức Giang,Đức Thượng;L Vạn Xuân||Trạm Trôi',
'Dương Hòa':'P Vạn Xuân - Hoài Đức|Đội 2;C Dương Hòa 1||Minh Khai,Dương Liễu,Cát Quế A;C Dương Hòa 2||Yên Sở,Đắc Sở,Cát Quế B',
'Sơn Đồng':'P Hoài Đức C|Thôn Phương Bảng 1;C Sơn Đồng||Lại Yên,Tiền Yên,Song Phương;L Nguyễn Viết Thứ||Sơn Đồng;L Vân Canh',
'An Khánh':'P Hoài Đức B|Đường Nam An Khánh;C An Khánh;C An Thượng||Vân Côn;C Đông La||La Phù',
'Đan Phượng':'P Đan Phượng|19 phố Phan Đình Phùng;C Đan Phượng||Thượng Mỗ;C Lương Thế Vinh||Đồng Tháp,Song Phượng',
'Ô Diên':'P Hồng Thái|319 đường Hồng Hà;P Tân Lập|251 đường Hạ Hội;P Green City Academy|Thôn Thượng Hội;C Hồng Hà||Liên Hồng,Liên Hà;C Tân Lập||Liên Trung;C Tô Hiến Thành||Tân Hội',
'Liên Minh':'P Thọ Xuân|Cụm 5;C Liên Minh',
'Gia Lâm':'P Cao Bá Quát - Gia Lâm|57 đường Cổ Bi;P Dương Xá|48 đường Ỷ Lan;P Lý Thánh Tông|Đường Nguyễn Bình;P Tô Hiệu - Gia Lâm|163 Ỷ Lan;P Vinschool Ocean Park|Khu đô thị Gia Lâm;C Gia Lâm||Trâu Quỳ,Kiêu Kỵ;C Lý Nhân Tông||Dương Xá,Cổ Bi',
'Thuận An':'C Cao Bá Quát||Đặng Xá,Phú Thị;C Thuận An||Kim Sơn,Lệ Chi,Dương Quang',
'Bát Tràng':'P Nguyễn Văn Cừ|Thôn Thuận Tốn;C Đa Tốn||Đông Dư;C Bát Tràng||Kim Lan,Văn Đức',
'Phù Đổng':'P Yên Viên|18/670 Hà Huy Tập;P Bắc Đuống|133 Đặng Phúc Thông;P Lê Ngọc Hân|43 tổ dân phố Cơ khí Yên Viên;P Võ thuật Bảo Long|447 đê Tả Đuống, thôn Hạ;C Phù Đổng;C Yên Thường;C Yên Viên||Thị trấn Yên Viên;C Ninh Hiệp',
'Thư Lâm':'P Đông Anh|Tổ 9;P Liên Hà|Thôn Lỗ Khê;L Liên Hà;L Thư Lâm;L Thụy Lâm;L Vân Hà;L Xuân Nộn',
'Đông Anh':'P Cổ Loa|Đường Đông Hội;P An Dương Vương|Tổ 12;P Kinh Đô|Thôn Ngoài;C Ngô Quyền|Đông Hội;C Nguyễn Huy Tưởng|Tổ 2;C Việt Hùng||An Dương Vương;C Xuân Canh||Đông Hội;L Cổ Loa|Thôn Nhồi Trên, Cổ Loa;L Đào Duy Tùng|Thôn Đài Bi;L Dục Tú|Thôn Dục Tú;L Mai Lâm;L Uy Nỗ',
'Phúc Thịnh':'P Vân Nội|Thôn Ba Chữ;P Phạm Ngũ Lão|2A thôn Đìa;P Archimedes Đông Anh|Đường 23B, thôn Cổ Dương;P Minh Trí|11 ngõ 17, thôn Bến Trung;L Bắc Hồng;L Lê Hữu Tựu||Nguyên Khê;L Nam Hồng;L Tiên Dương;L Vân Nội',
'Thiên Lộc':'P Bắc Thăng Long|Thôn Bầu;P Chu Văn An|5 đường Kim Chung;C Kim Chung;C Thiên Lộc;L Đại Mạch||Bùi Quang Mai;L Kim Nỗ;L Võng La',
'Vĩnh Thanh':'P Ngô Quyền - Đông Anh|Thôn Vĩnh Thanh;L Vĩnh Ngọc|Thôn Ngọc Chi;L Hải Bối',
'Mê Linh':'P Tiền Phong|Thôn Trung Hậu Đoài;C Mê Linh||Văn Khê',
'Yên Lãng':'P Tiến Thịnh|Thôn Chu Trần;P Yên Lãng|Thôn Bồng Mạc;L Tiến Thịnh',
'Tiến Thắng':'P Tự Lập|Thôn Phú Mỹ;C Tiến Thắng;L Tiến Thắng A;L Tiến Thắng B',
'Quang Minh':'P Mê Linh|Thôn Thường Lệ;P Quang Minh|Thôn Chi Đông 2;C Đại Thịnh||Thanh Lâm B;C Quang Minh||Chi Đông;C Trưng Vương|Thanh Lâm;L Quang Minh||Kim Hoa',
'Sóc Sơn':'P Đa Phúc|29 đường Núi Đôi;P Sóc Sơn|Km 1 Quốc lộ 2;P Lam Hồng|Khối 5;P Lạc Long Quân|Thôn Miếu Thờ;L Chu Văn An||Tiên Dược;L Lê Quý Đôn||Đông Xuân;L Ngô Chi Lan||Tân Minh A,Tân Minh B;L Nguyễn Bỉnh Khiêm||Phù Linh;L Nguyễn Du|Km 2 Quốc lộ 2, xã Phù Lỗ;L Nguyễn Trãi||Mai Đình;L Sóc Sơn||Thị trấn Sóc Sơn',
'Đa Phúc':'P Xuân Giang|179 thôn Ba Hàng;C Xuân Giang',
'Nội Bài':'P Kim Anh|Khu Kim Anh;P Mạc Đĩnh Chi|Khu Kim Anh;C Thanh Xuân',
'Trung Giã':'P Trung Giã|Phố Nỉ;P Đặng Thai Mai|Thôn 4;C Kỳ Sơn||Bắc Sơn,Nam Sơn;C Trung Giã||Hồng Kỳ',
'Kim Anh':'P Minh Phú|Đường 35;L Minh Phú|Thôn Phú Hạ;L Minh Trí|Thôn Thắng Trí;L Tân Dân|Thôn Ninh Cầm'
};
// Quận, huyện cũ -> phường, xã mới, chỉ để người dùng gõ tên cũ vẫn tìm ra
const VUNGCU={
'Hoàn Kiếm':'Hoàn Kiếm,Cửa Nam',
'Ba Đình':'Ba Đình,Ngọc Hà,Giảng Võ',
'Hai Bà Trưng':'Hai Bà Trưng,Vĩnh Tuy,Bạch Mai',
'Đống Đa':'Đống Đa,Kim Liên,Văn Miếu - Quốc Tử Giám,Láng,Ô Chợ Dừa',
'Hoàng Mai':'Lĩnh Nam,Hoàng Mai,Vĩnh Hưng,Tương Mai,Định Công,Hoàng Liệt,Yên Sở',
'Thanh Xuân':'Thanh Xuân,Khương Đình,Phương Liệt',
'Cầu Giấy':'Cầu Giấy,Nghĩa Đô,Yên Hòa',
'Tây Hồ':'Tây Hồ,Phú Thượng',
'Bắc Từ Liêm':'Tây Tựu,Phú Diễn,Xuân Đỉnh,Đông Ngạc,Thượng Cát',
'Nam Từ Liêm':'Từ Liêm,Xuân Phương,Tây Mỗ,Đại Mỗ',
'Long Biên':'Long Biên,Bồ Đề,Việt Hưng,Phúc Lợi',
'Hà Đông':'Hà Đông,Dương Nội,Yên Nghĩa,Phú Lương,Kiến Hưng',
'Thanh Trì':'Thanh Liệt,Thanh Trì,Đại Thanh,Nam Phù,Ngọc Hồi',
'Chương Mỹ':'Chương Mỹ,Phú Nghĩa,Xuân Mai,Trần Phú,Hòa Phú,Quảng Bị',
'Sơn Tây':'Sơn Tây,Tùng Thiện,Đoài Phương',
'Thường Tín':'Thượng Phúc,Thường Tín,Chương Dương,Hồng Vân',
'Phú Xuyên':'Phú Xuyên,Phượng Dực,Chuyên Mỹ,Đại Xuyên',
'Thanh Oai':'Thanh Oai,Bình Minh,Tam Hưng,Dân Hòa',
'Ứng Hòa':'Vân Đình,Ứng Thiên,Hòa Xá,Ứng Hòa',
'Mỹ Đức':'Mỹ Đức,Hồng Sơn,Phúc Sơn,Hương Sơn',
'Ba Vì':'Minh Châu,Quảng Oai,Vật Lại,Cổ Đô,Bất Bạt,Suối Hai,Ba Vì,Yên Bài',
'Phúc Thọ':'Phúc Thọ,Phúc Lộc,Hát Môn',
'Thạch Thất':'Thạch Thất,Hạ Bằng,Tây Phương,Hòa Lạc,Yên Xuân',
'Quốc Oai':'Quốc Oai,Hưng Đạo,Kiều Phú,Phú Cát',
'Hoài Đức':'Hoài Đức,Dương Hòa,Sơn Đồng,An Khánh',
'Đan Phượng':'Đan Phượng,Ô Diên,Liên Minh',
'Gia Lâm':'Gia Lâm,Thuận An,Bát Tràng,Phù Đổng',
'Đông Anh':'Thư Lâm,Đông Anh,Phúc Thịnh,Thiên Lộc,Vĩnh Thanh',
'Mê Linh':'Mê Linh,Yên Lãng,Tiến Thắng,Quang Minh',
'Sóc Sơn':'Sóc Sơn,Đa Phúc,Nội Bài,Trung Giã,Kim Anh'
};
// Trường THCS theo tên trước đợt gộp, đổi tên 8/2026, chưa rõ nay thuộc trường nào. Phường, xã theo giasudantri.vn và Nghị quyết 1656.
const TENCU={
'Thượng Cát':'C Liên Mạc B',
'Phúc Lợi':'C Nguyễn Gia Thiều',
'Đại Mỗ':'C Genesis Hà Nội',
'Thanh Trì':'C Chu Văn An',
'Phúc Sơn':'C Tuy Lai B',
'Hồng Hà':'C An Dương|Cụm 6 Yên Phụ',
'Cầu Giấy':'C Ngoại Ngữ|Đường Phạm Văn Đồng',
'Vĩnh Tuy':'C Mai Động',
'Hai Bà Trưng':'C Đoàn Kết|Phố Chùa Vua;C Vân Hồ|Phố Bà Triệu',
'Định Công':'C Đại Kim|Đường Kim Giang',
'Việt Hưng':'C Chu Văn An|Khu tái định cư Giang Biên',
'Thanh Xuân':'C Phan Đình Giót;C Thanh Xuân Trung|90 Nguyễn Tuân',
'Hà Đông':'C Mỗ Lao|Khu đô thị Mỗ Lao;C Văn Quán|Khu đô thị Văn Quán;C Văn Khê B;L Hà Nội - Thăng Long|Khu đô thị Xa La',
'Đại Thanh':'C Tam Hiệp;C Hữu Hòa',
'Nam Phù':'C Duyên Hà;C Vạn Phúc',
'Chương Mỹ':'C Biên Giang|Quốc lộ 6;C Chúc Sơn|Tổ dân phố Đông Sơn;C Đại Yên;C Ngọc Hòa;C Phụng Châu;C Thụy Hương;C Tiên Phương',
'Phú Nghĩa':'C Trường Yên',
'Sơn Tây':'C Hồng Hà',
'Thượng Phúc':'C Tân Minh',
'Thường Tín':'C Hiền Giang;C Hòa Bình;C Nhị Khê;C Thị trấn Thường Tín;C Tiền Phong;C Văn Phú;L Thăng Long',
'Phú Xuyên':'C Hồng Thái|Thôn Duyên Trang;C Minh Cường|Thôn Đống Chanh;C Nam Tiến|Thôn Chanh Thôn;C Phú Minh|Thôn Đường;C Quang Trung|Thôn Phú Nhiêu;C Thống Nhất|Thôn Thượng Giáp;C Văn Tự|Thôn Nguyên Hanh',
'Phượng Dực':'C Hoàng Long;C Hồng Minh;C Phú Túc;C Phượng Dực;C Văn Hoàng',
'Dân Hòa':'C Dân Hòa',
'Ứng Thiên':'C Hoa Sơn|Miêng Thượng, Hoa Sơn;C Liên Bạt|Lưu Khê, Liên Bạt;C Quảng Phú Cầu|Quảng Nguyên, Quảng Phú Cầu;C Trường Thịnh|Trung Thịnh, Trường Thịnh;C Viên An|Viên Ngoại, Viên An;C Viên Nội',
'Hương Sơn':'C An Tiến;C Đốc Tín;C Hùng Tiến;C Vạn Kim',
'Quảng Oai':'C Đông Quang;C Tiên Phong',
'Bất Bạt':'C Cẩm Lĩnh;C Sơn Đà;C Thuần Mỹ;C Tòng Bạt',
'Suối Hai':'C Ba Trại;C Tản Lĩnh',
'Ba Vì':'L Hợp Nhất',
'Yên Bài':'C Vân Hòa;C Yên Bài A;C Yên Bài B',
'Hát Môn':'C Hiệp Thuận;C Liên Hiệp;C Ngọc Tảo;C Tam Thuấn;C Thanh Đa',
'Tây Phương':'C Bình Phú;C Chàng Sơn|Thôn 1, Chàng Sơn;C Dị Nậu|Thôn Hòa Bình, Dị Nậu;C Hương Ngải|Thôn 8, Hương Ngải;C Hữu Bằng|Thôn Miễu, Hữu Bằng;C Minh Hà Canh Nậu|Thôn 4, Canh Nậu;C Phùng Xá|Thôn Vĩnh Lộc, Phùng Xá;C Thạch Xá|Thôn Yên, Thạch Xá',
'Sơn Đồng':'C Nguyễn Văn Huyên',
'Liên Minh':'C Phương Đình|Thôn La Thạch, Phương Đình;C Thọ An|Cụm 4, Thọ An;C Thọ Xuân|Cụm 3, Thọ Xuân;C Trung Châu|Thôn 4, Trung Châu',
'Phù Đổng':'C Dương Hà;C Đình Xuyên;C Trung Mầu',
'Mê Linh':'C Tiền Phong;C Tráng Việt',
'Yên Lãng':'C Chu Phan;C Hoàng Kim;C Liên Mạc',
'Tiến Thắng':'C Tam Đồng;C Thanh Lâm A;C Tự Lập',
'Đa Phúc':'C Bắc Phú;C Đức Hòa;C Kim Lũ;C Tân Hưng;C Việt Long;C Xuân Thu',
'Nội Bài':'C Hiền Ninh;C Phú Cường;C Phú Minh;C Quang Tiến'
};
// Trường chưa xác định chắc phường, xã mới: vẫn tìm được theo tên, không gắn vào khu vực nào. Khóa là quận, huyện cũ.
const CHUACHAC={
'Ba Đình':'C Vinschool Metropolis',
'Ba Vì':'C TTNC Bò và Đồng cỏ Ba Vì',
'Bắc Từ Liêm':'C Pascal;L Tây Hà Nội',
'Cầu Giấy':'P Global;P Hồng Bàng;L FPT Cầu Giấy;C Quốc tế Gateway',
'Đông Anh':'C Tàm Xá|Xã Tàm Xá;C Thị trấn Đông Anh|Thị trấn Đông Anh;C Pascal Đông Anh',
'Đống Đa':'P Ngô Tất Tố;P Quốc tế Phú Châu;N Alfred Nobel;C Nguyễn Văn Huyên;L Xã Đàn',
'Gia Lâm':'L Hanoi Victoria',
'Hà Đông':'C Thực nghiệm Victory',
'Hai Bà Trưng':'L Hòa Bình - La Trobe;L Nguyễn Đình Chiểu',
'Hoài Đức':'C Alpha;L Newton;L Vinschool Thăng Long',
'Hoàng Mai':'L Quốc tế Việt Nam Singapore',
'Long Biên':'C Hy Vọng',
'Mê Linh':'C Phạm Hồng Thái;C Vạn Yên|Xã Vạn Yên',
'Mỹ Đức':'C Tế Tiêu',
'Phú Xuyên':'C Đại Thắng;C Nam Triều;C Sơn Hà;C Thụy Phú;C Tri Trung',
'Phúc Thọ':'C Cẩm Đình;C Phương Độ',
'Quốc Oai':'P Phú Bình;L Spring Hill',
'Sóc Sơn':'P Phùng Khắc Khoan;L Capitole',
'Tây Hồ':'C Hàn Thuyên',
'Thanh Oai':'L Xanh Tuệ Đức;L Victoria Thăng Long',
'Thanh Trì':'C Tả Thanh Oai;C Thanh Liệt;C Thị trấn Văn Điển',
'Thanh Xuân':'P Dân lập Hà Nội;P Đông Nam Á;P Hồ Xuân Hương;C Archimedes Academy;L Ngôi sao Hà Nội;L VietSchool Padora',
'Ứng Hòa':'C Nguyễn Thượng Hiền|Thị trấn Vân Đình'
};
// Phường, xã chưa tra được đủ danh sách THCS
const THIEUTHCS=['Phương Liệt','Phượng Dực','Yên Bài','Tây Phương','Hòa Lạc','Vĩnh Thanh','Mê Linh','Yên Lãng','Nội Bài','Đa Phúc'];
const PHUONG=['Hoàn Kiếm','Cửa Nam','Ba Đình','Ngọc Hà','Giảng Võ','Hai Bà Trưng','Vĩnh Tuy','Bạch Mai','Đống Đa','Kim Liên','Văn Miếu - Quốc Tử Giám','Láng','Ô Chợ Dừa','Hồng Hà','Lĩnh Nam','Hoàng Mai','Vĩnh Hưng','Tương Mai','Định Công','Hoàng Liệt','Yên Sở','Thanh Xuân','Khương Đình','Phương Liệt','Cầu Giấy','Nghĩa Đô','Yên Hòa','Tây Hồ','Phú Thượng','Tây Tựu','Phú Diễn','Xuân Đỉnh','Đông Ngạc','Thượng Cát','Từ Liêm','Xuân Phương','Tây Mỗ','Đại Mỗ','Long Biên','Bồ Đề','Việt Hưng','Phúc Lợi','Hà Đông','Dương Nội','Yên Nghĩa','Phú Lương','Kiến Hưng','Thanh Liệt','Chương Mỹ','Sơn Tây','Tùng Thiện'];
const tenKV=k=>(PHUONG.includes(k)?'Phường ':'Xã ')+k;
const NHAN={P:'THPT ',N:'THCS và THPT ',C:'THCS ',L:'Tiểu học và THCS '};
const doc=(o,cu)=>Object.entries(o).flatMap(([kv,s])=>s.split(';').filter(Boolean).map(x=>{const [a,b,c]=x.slice(2).split('|');return{ten:NHAN[x[0]]+a,goc:NHAN[x[0]=='L'?'C':x[0]]+a,dc:b||'',cu:c?c.split(',').map(t=>'THCS '+t):[],kv:cu?'':kv,kvcu:cu?kv:'',xua:0};}));
const DST=[...doc(TRUONG),...doc(TENCU).map(x=>({...x,xua:1})),...doc(CHUACHAC,1)];
// ===== Lưu ý phổ thông cho trường chưa có bài báo. Đây là lưu ý chung, KHÔNG phải cảnh báo ghi nhận tại trường =====
// Nội thành: các phường thuộc 12 quận cũ và phường Thanh Liệt. Ba phường còn lại vốn là thị xã Sơn Tây và huyện Chương Mỹ.
const NOITHANH=PHUONG.filter(k=>!['Chương Mỹ','Sơn Tây','Tùng Thiện'].includes(k));
const QUANCU=['Ba Đình','Hoàn Kiếm','Hai Bà Trưng','Đống Đa','Tây Hồ','Cầu Giấy','Thanh Xuân','Hoàng Mai','Long Biên','Bắc Từ Liêm','Nam Từ Liêm','Hà Đông'];
const laNoi=x=>x.kv?NOITHANH.includes(x.kv):QUANCU.includes(x.kvcu);
// [hình trong HINH, nguy cơ, cách đi an toàn]
const PHOTHONG={
 noi:[
  ['via','Ô tô, xe máy, hàng quán chiếm vỉa hè nên phải đi xuống lòng đường.','Nhìn phía sau trước khi bước xuống, đi sát mép đường và trở lại vỉa hè ngay khi có chỗ.'],
  ['khuat','Phụ huynh đỗ xe kín trước cổng, xe đang chạy không thấy người bước ra từ giữa hai xe.','Không bước ra từ khe giữa hai xe. Đi tới chỗ thoáng rồi mới sang đường.'],
  ['lach','Phố nhiều làn, xe đông giờ cao điểm và ít nhường người đi bộ.','Sang đường ở vạch kẻ hoặc nơi có đèn, đi cùng nhóm và giơ tay ra hiệu.'],
  ['cat','Xe máy luồn lách, cắt ngang đầu xe khác khi đường đông.','Đi chậm, giữ khoảng cách với xe phía trước và tránh xa xe buýt, xe khách.'],
  ['hep','Đường, ngõ quanh trường chật lại khi nhiều xe quay đầu cùng lúc.','Xuống xe dắt bộ ở đoạn đông và hẹn phụ huynh đón cách cổng một đoạn.']],
 ngoai:[
  ['taigan','Xe tải, xe chở vật liệu đi chung đường với học sinh, nhất là trên đường liên xã, đường tỉnh, quốc lộ.','Đi sát mép phải, không đi song song cạnh xe tải. Thấy xe tải rẽ thì dừng lại chờ.'],
  ['nga','Từ đường thôn, ngõ ra đường lớn thường khuất tầm nhìn, nhiều ngã ba, ngã tư không có đèn tín hiệu.','Dừng hẳn trước khi ra đường lớn, nhìn hai phía rồi mới đi.'],
  ['oga','Có đoạn đường hỏng, nhiều cát bụi, buổi tối thiếu đèn đường.','Giảm tốc độ, tránh vũng nước. Trời tối phải bật đèn và mặc áo sáng màu.'],
  ['lan','Đường vắng nên xe chạy nhanh, dễ vượt ẩu và lấn sang làn ngược chiều.','Không vượt ở đoạn cong, đoạn khuất. Thấy xe ngược chiều vượt thì giảm tốc, nép vào lề.'],
  ['dauTran','Nhà xa trường nên hay rủ nhau đi xe điện thành nhóm, chở ba, đi hàng ngang.','Đi hàng một, không chở quá số người và luôn đội mũ có cài quai.']]
};
const LUAT=(thpt,noi,chung)=>[
 thpt||chung?'<b>Tuổi lái xe:</b> đủ 16 tuổi mới được đi xe gắn máy, kể cả xe máy điện cùng nhóm. Đủ 18 tuổi và có giấy phép mới được đi xe mô tô.':'<b>Tuổi lái xe:</b> học sinh THCS chưa đủ 16 tuổi nên không được đi xe gắn máy, xe máy điện. Em có thể đi bộ, xe đạp hoặc xe buýt.',
 '<b>Mũ bảo hiểm:</b> đội mũ đạt chuẩn và cài quai khi đi xe đạp điện, xe gắn máy, xe máy, kể cả khi ngồi sau.',
 '<b>Đi xe đạp, xe đạp điện:</b> đi hàng một, chỉ chở một người. Chỉ được chở thêm nếu có một trẻ dưới 7 tuổi.',
 noi?'<b>Đi bộ:</b> đi trên vỉa hè, qua đường ở nơi có đèn, vạch kẻ, cầu vượt hoặc hầm. Không trèo qua dải phân cách.':'<b>Đi bộ:</b> nơi không có vỉa hè thì đi sát mép đường bên phải. Nơi không có vạch kẻ thì chỉ qua đường khi an toàn và giơ tay ra hiệu.',
 noi?'<b>Khi lái xe:</b> chấp hành đèn tín hiệu, không đi lên vỉa hè, không dùng điện thoại, tai nghe hay che ô.':'<b>Khi lái xe:</b> không dùng điện thoại, tai nghe hay che ô. Đi xe đạp từ 18 giờ đến 6 giờ sáng phải có đèn hoặc báo hiệu trước và sau xe.'];
// Nội dung cho một trường: ngõ thì ưu tiên nguy cơ đường hẹp, còn lại xoay vòng theo thứ tự trong danh sách
const MAU=[{ten:'THPT',dc:'',kv:'Ba Đình',nhan:'Trường ở nội thành',mota:'Các phường thuộc 12 quận cũ'},{ten:'THPT',dc:'',kv:'Sóc Sơn',nhan:'Trường ở ngoại thành',mota:'Các xã, phường thuộc 17 huyện cũ và thị xã Sơn Tây'}];
function phoThong(x,i){
 const noi=laNoi(x),ds=PHOTHONG[noi?'noi':'ngoai'];
 let b=/ngõ/i.test(x.dc)&&noi?4:/quốc lộ|đường 35/i.test(x.dc)?0:i%ds.length;
 const chon=[0,1,2].map(k=>ds[(b+k)%ds.length]);
 return `<div class="dnh-pt"><p class="dnh-luu">${x.nhan?'Đây là':'Chưa tìm thấy bài báo riêng về trường này. Dưới đây là'} lưu ý chung cho cổng trường ở ${noi?'nội thành':'ngoại thành'}, không phải cảnh báo đã ghi nhận tại trường.</p>${hinh(chon[0][0])}
<h3>Nguy cơ thường gặp ở ${noi?'nội thành':'ngoại thành'}</h3><ol>${chon.map(c=>`<li><b>${c[1]}</b> ${c[2]}</li>`).join('')}</ol>
<h3>Chấp hành luật giao thông</h3><ul>${LUAT(/THPT/.test(x.ten),noi,!!x.nhan).map(t=>`<li>${t}</li>`).join('')}</ul>
<p class="dnh-gio">Theo Luật Trật tự, an toàn giao thông đường bộ số 36/2024/QH15, các điều 9, 30, 31, 33 và 59.</p></div>`;
}
const CAPNHAT='24/12/2026';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bo=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const ngay=d=>d.split('-').reverse().map(Number).join('/');
const moiNhat=p=>p.src.map(s=>s[1]).sort().pop();
const cu=p=>Date.now()-new Date(moiNhat(p)).getTime()>548*864e5; // hơn 18 tháng
DIEM.sort((a,b)=>moiNhat(b).localeCompare(moiNhat(a)));
const CSS=`.dnh{padding-bottom:24px}.dnh h2{font-size:18px;margin:26px 0 10px;color:var(--navy2,#062a66)}.dnh p{margin:0 0 10px}
.dnh-in{font-size:15px;color:#334155}.dnh-luu{border-left:3px solid var(--gold,#facc15);padding:2px 0 2px 12px;font-size:14px;color:#334155;margin:12px 0 18px}
.dnh-loc{display:grid;gap:10px;margin-bottom:12px}.dnh-loc input,.dnh-loc select{font:inherit;width:100%;min-height:46px;padding:10px 12px;border:1px solid #94a3b8;border-radius:10px;background:#fff;color:#0f172a}
.dnh-loc input:focus-visible,.dnh-loc select:focus-visible,.dnh summary:focus-visible,.dnh a:focus-visible{outline:3px solid var(--navy,#0b3d91);outline-offset:2px}
.dnh-dem{font-size:14px;color:#475569;margin:0 0 10px}
@media(min-width:560px){.dnh-loc{grid-template-columns:1fr}}
.dnh-the{background:#fff;border:1px solid var(--line,#d5deeb);border-radius:14px;padding:16px;margin-bottom:12px}
.dnh-the h3{margin:0;font-size:17px;line-height:1.3;color:#0f172a}.dnh-vt{font-size:14px;color:#475569;margin:3px 0 10px!important}
.dnh-l{display:flex;flex-wrap:wrap;gap:4px 14px;margin:0 0 8px;font-size:13px;font-weight:700}.dnh-l span:before{content:"";display:inline-block;width:9px;height:9px;border-radius:2px;background:currentColor;margin-right:6px}
.dnh-gio{font-size:14px;color:#334155}.dnh-moi{font-size:14px;color:#14532d}.dnh-cu{font-size:14px;color:#92400e}
.dnh summary{cursor:pointer;font-weight:700;color:var(--navy,#0b3d91);padding:10px 0;font-size:15px}.dnh ul{margin:0 0 8px;padding-left:20px}.dnh li{margin-bottom:6px}
.dnh-ng{font-size:13px;color:#475569;border-top:1px solid var(--line,#d5deeb);padding-top:8px;margin-top:4px}.dnh-ng a{color:var(--navy,#0b3d91);display:inline-block;padding:4px 0;overflow-wrap:anywhere}
.dnh-h{margin:-16px -16px 14px}.dnh-h svg{display:block;width:100%;height:auto;border-radius:13px 13px 0 0}.dnh-h figcaption{font-size:12.5px;line-height:1.45;color:#475569;padding:8px 16px 0}
.dnh-them{display:block;width:100%;min-height:48px;border:1px solid var(--navy,#0b3d91);border-radius:12px;background:#fff;color:var(--navy,#0b3d91);font-weight:700;margin-bottom:12px}
.dnh-tr{list-style:none;padding:0!important}.dnh-tr li{padding:10px 0;border-bottom:1px solid var(--line,#d5deeb);margin:0!important}.dnh-tr small{display:block;font-size:13px;color:#475569}.dnh-tr summary small{font-weight:400}.dnh-tr summary{padding:0;color:#0f172a}.dnh-tr .dnh-xem{color:var(--navy,#0b3d91);font-size:14px;font-weight:700;text-decoration:underline;display:inline-block;padding:6px 0}.dnh-tr details[open] .dnh-xem{display:none}.dnh-pt h3{font-size:16px;margin:14px 0 6px}.dnh-pt ol{margin:0;padding-left:20px}.dnh-pt .dnh-h{margin:0 0 8px}.dnh-pt .dnh-h svg{border-radius:12px}.dnh-pt .dnh-h figcaption{padding:6px 0 0}.dnh-tr .dnh-pt ul{list-style:disc;padding-left:20px!important}.dnh-tr .dnh-pt li{border:0;padding:0;margin-bottom:6px!important}.dnh-tr button{border:0;background:none;padding:6px 0;color:#b91c1c;font-weight:700;font-size:14px;text-align:left;text-decoration:underline}
.dnh-tr .dnh-do{color:#b91c1c}.dnh-tr .dnh-the{border:0;padding:0;margin:8px 0 0}.dnh-tr .dnh-the .dnh-h{margin:0 0 10px}.dnh-tr .dnh-the .dnh-h svg{border-radius:12px}.dnh-tr .dnh-the .dnh-h figcaption{padding:6px 0 0}.dnh-tr .dnh-the li{border:0;padding:0}.dnh-the>h3+.dnh-tr{margin-bottom:18px}.dnh h2[tabindex]{outline:0;scroll-margin-top:70px}.dnh [data-kvs]{scroll-margin-top:70px}
.dnh-kv{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin-bottom:18px}.dnh-kv button{min-height:52px;padding:8px 10px;border:1px solid var(--line,#d5deeb);border-radius:10px;background:#fff;color:#0f172a;text-align:left;font:inherit;font-size:15px;line-height:1.25}.dnh-kv small{display:block;font-size:13px;color:#475569}
.dnh-tab{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}.dnh-tab button{min-height:46px;border:1px solid var(--navy,#0b3d91);border-radius:10px;background:#fff;color:var(--navy,#0b3d91);font:inherit;font-weight:700}.dnh-tab [aria-pressed=true]{background:var(--navy,#0b3d91);color:#fff}.dnh button:focus-visible{outline:3px solid var(--gold,#facc15);outline-offset:2px}
.dnh-c{animation:0s ease-in-out infinite alternate}.dnh-h.chay .dnh-c{animation-duration:2.2s}.phai{animation-name:dnh-p}.trai{animation-name:dnh-t}.len{animation-name:dnh-l}.xuong{animation-name:dnh-x}.phaicham{animation-name:dnh-pc}.traicham{animation-name:dnh-tc}.catngang{animation-name:dnh-cn}.re{animation-name:dnh-pc}.lac{animation-name:dnh-lc}.lang{animation-name:dnh-lg}
@keyframes dnh-p{to{transform:translateX(22px)}}@keyframes dnh-t{to{transform:translateX(-22px)}}@keyframes dnh-l{to{transform:translateY(-16px)}}@keyframes dnh-x{to{transform:translateY(16px)}}@keyframes dnh-pc{to{transform:translateX(9px)}}@keyframes dnh-tc{to{transform:translateX(-9px)}}@keyframes dnh-cn{to{transform:translate(8px,11px)}}@keyframes dnh-lc{from{transform:translateX(-5px)}to{transform:translateX(5px)}}@keyframes dnh-lg{to{transform:translate(12px,-10px)}}
.dnh-bang{width:100%;border-collapse:collapse;font-size:15px;background:#fff}.dnh-bang td,.dnh-bang th{border-bottom:1px solid var(--line,#d5deeb);padding:8px 10px;text-align:left}.dnh-bang td:last-child,.dnh-bang th:last-child{text-align:right;font-variant-numeric:tabular-nums}`;
function the(p){
 const lam=p.l.length>1?p.l.flatMap(k=>LOAI[k].lam.slice(0,2)):LOAI[p.l[0]].lam;
 return `<article class="dnh-the">${hinh(p.h)}<h3>${esc(p.ten)}</h3><p class="dnh-vt">${esc(p.vt)}<br>${p.kv.length?esc(p.kv.map(tenKV).join(", ")):`Chưa xác định chắc phường, xã mới. Khu vực ${esc(p.cu)} (tên cũ)`}</p>
<div class="dnh-l">${p.l.map(k=>`<span style="color:${LOAI[k].mau}">${LOAI[k].ten}</span>`).join('')}</div>
<p>${esc(p.nd)}</p><p class="dnh-gio"><b>Thời điểm:</b> ${esc(p.gio)}</p>
${p.moi?`<p class="dnh-moi">${esc(p.moi)}</p>`:''}${cu(p)?'<p class="dnh-cu">Nguồn đã hơn 18 tháng, tình hình có thể đã thay đổi.</p>':''}
<details><summary>Em nên làm gì khi đi qua đây</summary><ul>${lam.map(x=>`<li>${x}</li>`).join('')}</ul></details>
<div class="dnh-ng">Nguồn: ${p.src.map(s=>`<a href="${esc(s[2])}" target="_blank" rel="noopener noreferrer">${esc(s[0])}${s[1]?', '+ngay(s[1]):''}</a>`).join('; ')}</div></article>`;
}
window.renderDiemNguyHiem=function(el){
 if(!document.getElementById('dnh-css')){const s=document.createElement('style');s.id='dnh-css';s.textContent=CSS;document.head.appendChild(s);}
 el.innerHTML=`<div class="dnh">${DEFS}
<p class="dnh-in">${DIEM.length} điểm gần trường và trên đường đi học đã được báo chí phản ánh, trải khắp Hà Nội. Chọn phường, xã của em để xem tất cả các trường ở đó, kèm nguy cơ và cách đi an toàn.</p>
<p class="dnh-luu">Đây chưa phải danh sách đầy đủ. Trường chưa có cảnh báo riêng không có nghĩa là đường trước cổng đã an toàn. Tổng hợp đến ${CAPNHAT}.</p>
<div class="dnh-loc"><input type="search" data-q placeholder="Tìm trường, phường, xã, tên phố" aria-label="Tìm trường, phường, xã, tên phố"></div>
<div data-kvs></div><div data-tr></div>
<div class="dnh-loc" data-ll><select data-l aria-label="Loại nguy cơ"><option value="">Tất cả nguy cơ</option>${Object.keys(LOAI).map(k=>`<option value="${k}">${LOAI[k].ten}</option>`).join('')}</select></div>
<p class="dnh-dem" data-dem aria-live="polite"></p><div data-ds></div>
<h2>Trường em chưa có trong danh sách?</h2>
<div class="dnh-the"><p>Chọn theo nơi trường em đang ở:</p><ul class="dnh-tr">${MAU.map((m,i)=>`<li><details data-pt="${-i-1}"><summary><b>${m.nhan}</b><small>${m.mota}</small></summary><div></div></details></li>`).join('')}</ul></div>
<div class="dnh-the"><p>Tự quan sát đoạn đường trước cổng vào giờ tan học. Càng nhiều câu trả lời "có", em càng cần cẩn thận:</p>
<ul><li>Vỉa hè có bị xe hoặc hàng quán chiếm hết không?</li><li>Có xe tải, xe công trình chạy qua đúng giờ tan học không?</li><li>Học sinh có phải sang đường ở chỗ không có vạch kẻ, không có đèn không?</li><li>Có góc khuất, chỗ ngõ đâm ra đường lớn mà khó nhìn thấy xe không?</li><li>Có phải đi qua đường sắt không có rào chắn không?</li></ul>
<p>Thấy nguy hiểm thì báo giáo viên chủ nhiệm hoặc công an phường, xã.</p></div>
<h2>Các cổng trường thường xuyên ùn tắc</h2>
<div class="dnh-the"><p>Tháng 4/2025, Hà Nội có 152 cổng trường thường xuyên ùn tắc, tính cả tiểu học. Nguồn không công bố tên từng trường.</p>
<table class="dnh-bang"><thead><tr><th>Khu vực (tên cũ)</th><th>Số trường</th></tr></thead><tbody>${[['Hoàng Mai',26],['Thanh Xuân',16],['Hoàn Kiếm',14],['Đống Đa',14],['Tây Hồ',9],['Bắc Từ Liêm',8],['Cầu Giấy',7],['Long Biên',5],['Hà Đông',5],['Nam Từ Liêm',3],['Ba Đình',1],['Các huyện, thị xã ngoại thành',44]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table>
<div class="dnh-ng" style="border:0">Nguồn: <a href="https://batdongsan.baoxaydung.vn/ha-noi-se-to-chuc-lai-giao-thong-o-150-cong-truong-thuong-xuyen-un-tac-192250411154719137.htm" target="_blank" rel="noopener noreferrer">Báo Xây dựng, 11/4/2025</a></div></div>
<p class="dnh-dem">Phường, xã theo tên mới từ ngày 1/7/2025. Mở bài báo nguồn cần có mạng.</p></div>`;
 const $=s=>el.querySelector(s),q=$('[data-q]'),l=$('[data-l]');
 let so=8,khu='',loai='p';
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('chay',e.isIntersecting))):null;
 const khop=t=>DIEM.find(p=>p.tr&&p.tr.some(n=>n===t.goc.replace(/ - .*/,'')||n===t.goc||t.cu.includes(n))&&(t.kv?p.kv.includes(t.kv):p.cu===t.kvcu));
 const vungCu=k=>Object.keys(VUNGCU).find(v=>VUNGCU[v].split(',').includes(k))||'';
 const KVS=Object.keys(TRUONG).sort((a,b)=>a.localeCompare(b,'vi'));
 const dem=k=>{const a=DST.filter(x=>x.kv===k),n=a.filter(x=>!x.xua).length;return[n&&n+' trường',a.length>n&&(a.length-n)+' tên cũ'].filter(Boolean).join(', ')||'0 trường';};
 const nutKV=ks=>`<div class="dnh-kv">${ks.map(k=>`<button type="button" data-k="${esc(k)}"><b>${esc(k)}</b><small>${dem(k)}</small></button>`).join('')}</div>`;
 function dong(x,mot){
  const p=khop(x),i=DST.indexOf(x);
  const noiO=x.kv?(khu?'':tenKV(x.kv)):`Khu vực ${x.kvcu} (tên cũ). Chưa xác định chắc phường, xã mới${/THPT/.test(x.ten)?'':' và tên trường hiện nay'}`;
  const phu=[x.dc,noiO].filter(Boolean).join(', ')+(x.kv&&!x.dc?(khu?'':'. ')+'Chưa có nguồn địa chỉ':'');
  return `<li><details data-pt="${i}"${p?` data-p="${DIEM.indexOf(p)}"`:''}${mot?' open':''}><summary><b>${esc(x.ten)}</b>${phu?`<small>${esc(phu)}</small>`:''}${x.cu.length?`<small>Gồm trường cũ: ${esc(x.cu.map(t=>t.slice(5)).join(', '))}</small>`:''}<span class="dnh-xem${p?' dnh-do':''}">${p?'Có cảnh báo, bấm để xem':'Xem nguy cơ thường gặp và lưu ý'}</span></summary><div></div></details></li>`;
 }
 function ve(){
  const t=bo(q.value.trim()).replace(/^(truong|phuong|xa) /,'');
  const kvK=t?KVS.filter(k=>bo(k+' '+vungCu(k)).includes(t)):[];
  $('[data-kvs]').innerHTML=khu?`<button type="button" class="dnh-them" data-lai>Chọn phường, xã khác</button>`
   :t?(kvK.length?`<h2>Phường, xã khớp với tìm kiếm</h2>${nutKV(kvK)}`:'')
   :`<h2>Chọn phường, xã</h2><div class="dnh-tab">${[['p','51 phường'],['x','75 xã']].map(a=>`<button type="button" data-lo="${a[0]}" aria-pressed="${loai===a[0]}">${a[1]}</button>`).join('')}</div>${nutKV(KVS.filter(k=>PHUONG.includes(k)===(loai==='p')))}`;
  const tr=khu?DST.filter(x=>x.kv===khu):t?DST.filter(x=>bo([x.ten,x.dc,...x.cu].join(' ')).includes(t)):[];
  const nhom=[['THPT',tr.filter(x=>/THPT/.test(x.ten))],['THCS',tr.filter(x=>!x.xua&&!/THPT/.test(x.ten))],['Tên trường THCS trước đợt gộp tháng 8/2026',tr.filter(x=>x.xua)]].filter(n=>n[1].length);
  $('[data-tr]').innerHTML=(khu?`<h2 data-dau tabindex="-1">${tenKV(khu)}: ${dem(khu)}</h2><p class="dnh-dem">Khu vực ${NOITHANH.includes(khu)?'nội thành':'ngoại thành'}${vungCu(khu)?', trước đây chủ yếu thuộc '+vungCu(khu):''}.${THIEUTHCS.includes(khu)?' Danh sách THCS theo tên mới ở đây chưa đủ.':''}</p>`:tr.length?`<h2>Trường khớp với tìm kiếm (${tr.length})</h2>`:'')
   +(khu&&!tr.length?`<div class="dnh-the"><p>Chưa tra được trường nào ở đây từ nguồn tin cậy. Em xem lưu ý chung bên dưới, phần Trường em chưa có trong danh sách.</p></div>`:'')+(tr.length?`<div class="dnh-the">${nhom.map(n=>`<h3>${n[0]} (${n[1].length})</h3>${n[1][0].xua?'<p class="dnh-dem">Các trường này có thể đã gộp hoặc đổi tên, em chọn đúng trường mình quen là được.</p>':''}<ul class="dnh-tr">${n[1].map(x=>dong(x,tr.length===1)).join('')}</ul>`).join('')}<div class="dnh-ng">Chưa gồm đủ trường tư thục cấp THCS. Nguồn: <a href="https://khoahoc.vietjack.com/bai-viet/6404/tra-cuu-ma-truong-thpt-ha-noi-2026-thi-tot-nghiep-moi-nhat" target="_blank" rel="noopener noreferrer">danh mục mã trường THPT 2026</a>; <a href="https://afamily.vn/ban-do-truong-hoc-126-phuong-xa-o-ha-noi-sau-sap-xep-tra-cuu-ngay-truong-con-ban-hien-ra-sao-236260820200358728.chn" target="_blank" rel="noopener noreferrer">aFamily, trường học sau sắp xếp, 21/8/2026</a>; tên cũ theo <a href="https://giasudantri.vn/truong-thcs-o-ha-noi/" target="_blank" rel="noopener noreferrer">Gia sư Dân Trí</a></div></div>`:'');
  const loc=DIEM.filter(p=>(!khu||p.kv.includes(khu))&&(!l.value||p.l.includes(l.value))&&(!t||bo([p.ten,p.vt,p.cu,...p.kv].join(' ')).includes(t)));
  const ds=loc.slice(0,so);
  $('[data-dem]').textContent=loc.length?`Có ${loc.length} điểm cảnh báo, nguồn mới nhất ở trên`:khu||tr.length?`Chưa có điểm cảnh báo nào từ báo chí${khu?' ở '+tenKV(khu).replace(/^./,c=>c.toLowerCase()):' khớp với tìm kiếm'}${l.value?' cho loại nguy cơ này':''}.`:'';
  $('[data-ds]').innerHTML=(ds.length?ds.map(the).join(''):tr.length||kvK.length||khu?'':'<div class="dnh-the"><p>Không tìm thấy trường, khu vực hoặc điểm nào khớp. Em thử gõ ngắn hơn, hoặc mở phần lưu ý theo nội thành, ngoại thành bên dưới.</p></div>')+(loc.length>so?`<button type="button" class="dnh-them" data-nua>Xem thêm ${loc.length-so} điểm</button>`:'');
  const nut=$('[data-nua]');if(nut)nut.onclick=()=>{so=999;ve();};
  if(io){io.disconnect();el.querySelectorAll('.dnh-h').forEach(f=>io.observe(f));}
  el.querySelectorAll('[data-pt]').forEach(d=>{const mo=()=>{const o=d.lastElementChild;if(d.open&&!o.firstChild){const i=+d.dataset.pt;o.innerHTML=d.dataset.p?the(DIEM[d.dataset.p]):phoThong(i<0?MAU[-i-1]:DST[i],Math.max(i,0));if(io)io.observe(o.querySelector('.dnh-h'));}};d.ontoggle=mo;mo();});
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{khu=b.dataset.k;q.value='';loc1();const h=$('[data-dau]');h.focus({preventScroll:true});h.scrollIntoView({block:'start'});});
  el.querySelectorAll('[data-lo]').forEach(b=>b.onclick=()=>{loai=b.dataset.lo;ve();});
  const lai=$('[data-lai]');if(lai)lai.onclick=()=>{khu='';loc1();$('[data-kvs]').scrollIntoView({block:'start'});};
 }
 function loc1(){so=8;ve();}
 q.oninput=()=>{khu='';loc1();};l.onchange=loc1;ve();
};
})();
