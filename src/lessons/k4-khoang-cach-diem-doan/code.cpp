// K4. Cột phát sóng: trạm P và đoạn đường dây AB. In: hình chiếu của P lên đường AB nằm TRONG hay NGOAI đoạn,
// bình phương khoảng cách từ P tới đường thẳng AB và tới đoạn AB, dạng phân số tối giản p/q (q = 1 thì chỉ in p).
// t = AP·AB / |AB|² là vị trí hình chiếu trên AB (0 ở A, 1 ở B). Khoảng cách tới đường = |AB × AP| / |AB|.
#include <bits/stdc++.h>
using namespace std;

// in phân số p/q tối giản (p ≥ 0, q > 0)
string frac(long long p, long long q) {
    long long g = __gcd(p, q);
    p /= g, q /= g;
    return q == 1 ? to_string(p) : to_string(p) + "/" + to_string(q);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("PHATSONG.INP", "r")) {
        freopen("PHATSONG.INP", "r", stdin);
        freopen("PHATSONG.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        long long px, py, ax, ay, bx, by;
        cin >> px >> py >> ax >> ay >> bx >> by;
        long long ux = bx - ax, uy = by - ay, wx = px - ax, wy = py - ay;   // @vec
        long long L = ux * ux + uy * uy;                                    // |AB|², tới 8·10^8
        long long t = wx * ux + wy * uy;                                    // @chieu
        long long cr = ux * wy - uy * wx;                                   // @duong
        string line = frac(cr * cr, L);                                     // cr² tới 6,4·10^17: long long
        string viTri, seg;
        if (t < 0) {                                                        // @doan
            viTri = "NGOAI", seg = to_string(wx * wx + wy * wy);            // gần A nhất
        } else if (t > L) {
            long long vx = px - bx, vy = py - by;
            viTri = "NGOAI", seg = to_string(vx * vx + vy * vy);            // gần B nhất
        } else {
            viTri = "TRONG", seg = line;
        }
        cout << viTri << ' ' << line << ' ' << seg << '\n';                // @in
    }
    return 0;
}
