// E19. Giá cổ phiếu n ngày. Mỗi ngày được mua, bán (giữ tối đa một cổ phiếu) hoặc không làm gì;
// bán xong phải nghỉ một ngày mới được mua lại. Lãi lớn nhất?
// Ba trạng thái cuối mỗi ngày: giữ (đang có cổ phiếu), vừa bán (hôm nay bán), rảnh (không có, được mua).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("COPHIEU2.INP", "r")) {
        freopen("COPHIEU2.INP", "r", stdin);
        freopen("COPHIEU2.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    // trước ngày đầu: chưa thể đang giữ hay vừa bán (âm vô cực), rảnh với lãi 0
    const long long NEG = LLONG_MIN / 4;
    long long hold = NEG, sold = NEG, rest = 0;
    for (int i = 0; i < n; i++) {
        long long p;
        cin >> p;
        // giữ: hôm qua đã giữ, hoặc hôm qua rảnh và hôm nay mua
        long long nh = max(hold, rest - p);                               // @mua
        // vừa bán: hôm qua đang giữ, hôm nay bán
        long long ns = hold + p;                                          // @ban
        // rảnh: hôm qua rảnh, hoặc hôm qua vừa bán (hôm nay là ngày nghỉ)
        long long nr = max(rest, sold);                                   // @nghi
        hold = nh;
        sold = ns;
        rest = nr;
    }
    cout << max(rest, sold) << '\n';                                      // @in-kq
    return 0;
}
