export type Formula = {
  id: string;
  title: string;
  tex: string;
  section: string;
  note?: string;
};

export const formulas: Formula[] = [
  { id: "interval", title: "Interval language", tex: "(a,b)=\\{x\\mid a<x<b\\},\\quad [a,b]=\\{x\\mid a\\le x\\le b\\}", section: "1-1" },
  { id: "abs-def", title: "Absolute value", tex: "|x|=\\begin{cases}x&x\\ge 0\\\\-x&x<0\\end{cases}", section: "1-4" },
  { id: "abs-eq", title: "Absolute-value equation", tex: "|A|=k\\ (k>0)\\iff A=k\\ \\text{ or }\\ A=-k", section: "1-4" },
  { id: "abs-ineq", title: "Absolute-value inequalities", tex: "|A|<k\\iff -k<A<k,\\qquad |A|>k\\iff A<-k\\ \\text{ or }\\ A>k", section: "1-4" },
  { id: "exp-laws", title: "Exponent laws", tex: "a^ma^n=a^{m+n},\\ (a^m)^n=a^{mn},\\ a^{-n}=1/a^n\\ (a\\ne 0)", section: "1-5" },
  { id: "slope", title: "Slope", tex: "m=\\dfrac{y_2-y_1}{x_2-x_1}", section: "2-2" },
  { id: "perp", title: "Perpendicular slopes", tex: "m_1m_2=-1\\quad(m_1,m_2\\text{ finite, nonzero})", section: "2-2" },
  { id: "point-slope", title: "Point-slope", tex: "y-y_1=m(x-x_1)", section: "2-3" },
  { id: "slope-int", title: "Slope-intercept", tex: "y=mx+b", section: "2-3" },
  { id: "direct", title: "Direct variation", tex: "y=kx", section: "2-4" },
  { id: "i2", title: "Imaginary unit", tex: "i^2=-1,\\quad i^3=-i,\\quad i^4=1", section: "3-1" },
  { id: "mod", title: "Modulus and conjugate", tex: "|a+bi|=\\sqrt{a^2+b^2},\\quad (a+bi)(a-bi)=a^2+b^2", section: "3-1" },
  { id: "zpp", title: "Zero-product property", tex: "AB=0\\iff A=0\\ \\text{ or }\\ B=0", section: "3-4" },
  { id: "cts", title: "Complete the square", tex: "x^2+bx=\\left(x+\\tfrac{b}{2}\\right)^2-\\left(\\tfrac{b}{2}\\right)^2", section: "3-5" },
  { id: "qf", title: "Quadratic formula", tex: "x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}", section: "3-5" },
  { id: "disc", title: "Discriminant", tex: "\\Delta=b^2-4ac", section: "3-5" },
  { id: "vertex", title: "Vertex shortcut", tex: "h=-\\dfrac{b}{2a},\\quad k=f(h)", section: "3-6" },
  { id: "vertex-form", title: "Vertex form", tex: "f(x)=a(x-h)^2+k", section: "3-6" },
  { id: "comp", title: "Composition", tex: "(g\\circ f)(x)=g\\bigl(f(x)\\bigr)", section: "4-4" },
  { id: "arith", title: "Arithmetic sequence", tex: "a_n=a_1+(n-1)d", section: "4-5" },
  { id: "geom", title: "Geometric sequence", tex: "a_n=a_1 r^{n-1}", section: "4-5" },
  { id: "cubes", title: "Sum and difference of cubes", tex: "a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)", section: "5-3" },
  { id: "remainder", title: "Remainder theorem", tex: "p(x)=(x-c)q(x)+p(c)", section: "5-4" },
  { id: "rrt", title: "Rational root theorem", tex: "\\text{possible }p/q:\\ p\\mid a_0,\\ q\\mid a_n", section: "5-5" },
  { id: "ha", title: "Horizontal asymptote", tex: "\\deg P<\\deg Q\\Rightarrow y=0;\\ \\deg P=\\deg Q\\Rightarrow y=\\tfrac{a_n}{b_m}", section: "6-5" },
  { id: "inv", title: "Inverse functions", tex: "f\\bigl(f^{-1}(x)\\bigr)=x,\\quad f^{-1}\\bigl(f(x)\\bigr)=x", section: "7-1" },
  { id: "log-def", title: "Logarithm definition", tex: "\\log_b a=c\\iff b^c=a", section: "7-3" },
  { id: "log-laws", title: "Logarithm laws", tex: "\\log(xy)=\\log x+\\log y,\\ \\log(x/y)=\\log x-\\log y,\\ \\log(x^k)=k\\log x", section: "7-3" },
  { id: "cob", title: "Change of base", tex: "\\log_b a=\\dfrac{\\log_k a}{\\log_k b}", section: "7-3" },
  { id: "cont", title: "Continuous growth/decay", tex: "A=A_0 e^{kt}", section: "7-7" },
  { id: "half", title: "Half-life", tex: "t_{1/2}=\\dfrac{\\ln 2}{|k|}", section: "7-7" },
  { id: "shift", title: "Shifts", tex: "f(x)+k\\ \\text{up},\\ f(x-h)\\ \\text{right}", section: "8-1" },
  { id: "circle", title: "Circle", tex: "(x-h)^2+(y-k)^2=r^2", section: "9-1" },
  { id: "parab", title: "Vertical parabola (conic)", tex: "(x-h)^2=4p(y-k)", section: "9-2" },
  { id: "ellipse", title: "Ellipse", tex: "\\dfrac{(x-h)^2}{a^2}+\\dfrac{(y-k)^2}{b^2}=1", section: "9-3" },
  { id: "hyper", title: "Hyperbola", tex: "\\dfrac{(x-h)^2}{a^2}-\\dfrac{(y-k)^2}{b^2}=1", section: "9-4" },
  { id: "hyper-asym", title: "Hyperbola asymptotes", tex: "y-k=\\pm\\dfrac{b}{a}(x-h)\\quad\\text{for }\\dfrac{(x-h)^2}{a^2}-\\dfrac{(y-k)^2}{b^2}=1", section: "9-4" },
  { id: "piecewise", title: "Piecewise function", tex: "f(x)=\\begin{cases}f_1(x)&x\\in I_1\\\\f_2(x)&x\\in I_2\\end{cases}", section: "8-4" },
  { id: "floor", title: "Floor / ceiling", tex: "\\lfloor x\\rfloor=\\max\\{n\\in\\mathbb{Z}:n\\le x\\},\\quad \\lceil x\\rceil=\\min\\{n\\in\\mathbb{Z}:n\\ge x\\}", section: "8-4" },
  { id: "cbrt", title: "Cube root parent", tex: "f(x)=\\sqrt[3]{x},\\quad \\text{domain }=\\mathbb{R}", section: "8-3" },
];
