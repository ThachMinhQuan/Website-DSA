// K3. Giao lộ: với mỗi cặp đoạn AB, CD, phân loại KHONG (không chung điểm), CAT (cắt nhau tại điểm trong của cả hai),
// CHAM (chung đúng một điểm, là đầu mút của ít nhất một đoạn), CHONG (chồng lên nhau một đoạn có độ dài dương).
// Bốn phép xét hướng: A, B ở hai phía CD và C, D ở hai phía AB thì cắt. Còn lại xét thẳng hàng và đầu mút.
#include <bits/stdc++.h>
using namespace std;

struct Pt {
    long long x, y;
};

int sgn(long long v) { return (v > 0) - (v < 0); }

// dấu của (b − a) × (c − a): 1 trái, −1 phải, 0 thẳng hàng. Tích tới 8·10^18: long long.
int ccw(Pt a, Pt b, Pt c) { return sgn((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)); }

bool lessPt(Pt a, Pt b) { return a.x < b.x || (a.x == b.x && a.y < b.y); }

// p đã thẳng hàng với a, b: p nằm trên đoạn khi nằm trong hình chữ nhật bao
bool onSeg(Pt p, Pt a, Pt b) {
    return min(a.x, b.x) <= p.x && p.x <= max(a.x, b.x) && min(a.y, b.y) <= p.y && p.y <= max(a.y, b.y);
}

string classify(Pt A, Pt B, Pt C, Pt D) {
    int d1 = ccw(C, D, A), d2 = ccw(C, D, B), d3 = ccw(A, B, C), d4 = ccw(A, B, D);  // @ccw
    if (d1 * d2 < 0 && d3 * d4 < 0) return "CAT";                                   // @cat
    if (d1 == 0 && d2 == 0) {                                                        // @thang-hang
        if (lessPt(B, A)) swap(A, B);
        if (lessPt(D, C)) swap(C, D);
        Pt lo = lessPt(A, C) ? C : A, hi = lessPt(B, D) ? B : D;
        if (lessPt(lo, hi)) return "CHONG";
        if (!lessPt(hi, lo)) return "CHAM";
        return "KHONG";
    }
    if ((d1 == 0 && onSeg(A, C, D)) || (d2 == 0 && onSeg(B, C, D)) ||               // @cham
        (d3 == 0 && onSeg(C, A, B)) || (d4 == 0 && onSeg(D, A, B)))
        return "CHAM";
    return "KHONG";
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("GIAOLO.INP", "r")) {
        freopen("GIAOLO.INP", "r", stdin);
        freopen("GIAOLO.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        Pt A, B, C, D;
        cin >> A.x >> A.y >> B.x >> B.y >> C.x >> C.y >> D.x >> D.y;
        cout << classify(A, B, C, D) << '\n';                                       // @in
    }
    return 0;
}
